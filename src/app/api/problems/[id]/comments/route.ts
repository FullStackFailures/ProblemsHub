import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem, { IProblem } from '@/lib/models/Problem'; // Import IProblem type
import { commentSchema } from '@/lib/utils/validation';
import { checkRateLimit } from '@/lib/utils/rateLimit';
import mongoose from 'mongoose';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ success: false, error: 'Invalid id' }, { status: 400 });
    }

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = 10;
    const skip = (page - 1) * limit;

    // ✅ FIXED: Added <IProblem> generic to .findById to solve the TS error
    const problem = await Problem.findById<IProblem>(params.id)
      .select('comments')
      .lean();

    if (!problem || !problem.comments) {
      return NextResponse.json({ success: true, data: { comments: [], total: 0 } });
    }

    // Sort: Newest first
    const sortedComments = [...problem.comments].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // ✅ FIXED: Ensure all fields are explicitly mapped for the frontend
    const formattedComments = sortedComments.map((c: any) => ({
      _id: c._id.toString(),
      name: c.name,
      content: c.content,
      votes: c.votes || 0,
      createdAt: c.createdAt,
      // CRITICAL: If this is null/undefined in DB, the frontend will "detach" it
      parentCommentId: c.parentCommentId ? c.parentCommentId.toString() : null,
      replyToName: c.replyToName || null,
    }));

    const paginatedComments = formattedComments.slice(skip, skip + limit);

    return NextResponse.json({
      success: true,
      data: {
        comments: paginatedComments,
        total: formattedComments.length,
        page,
        pages: Math.ceil(formattedComments.length / limit),
      },
    });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ success: false, error: 'Invalid id' }, { status: 400 });
    }

    const body = await request.json();
    const parsed = commentSchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.errors[0].message }, { status: 400 });
    }

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
    // ✅ FIX: Only check rate limit if we are NOT in development mode
    let allowed = true;
    if (process.env.NODE_ENV === 'production') {
        const limitResult = await checkRateLimit(ip, 'addComment');
        allowed = limitResult.allowed;
    }

    if (!allowed) {
        return NextResponse.json({ success: false, error: 'Rate limit' }, { status: 429 });
    }

    const newComment = {
      _id: new mongoose.Types.ObjectId(),
      name: parsed.data.name,
      content: parsed.data.content,
      votes: 0,
      voterFingerprints: [],
      createdAt: new Date(),
      // Use the incoming parent ID (the Root ID) to keep it Instagram-style
      parentCommentId: parsed.data.parentCommentId || null,
      replyToName: parsed.data.replyToName || null,
    };

    const updated = await Problem.findByIdAndUpdate(
      params.id,
      {
        $push: { comments: { $each: [newComment], $position: 0 } },
        $inc: { commentCount: 1 },
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: {
        comment: {
          ...newComment,
          _id: newComment._id.toString(),
        },
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}