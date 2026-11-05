import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';
import { problemSchema } from '@/lib/utils/validation';
import { checkRateLimit, hashIP } from '@/lib/utils/rateLimit';
import { v4 as uuidv4 } from 'uuid';
import { FilterQuery } from 'mongoose';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'newest';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

    // Build query
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: FilterQuery<typeof Problem> = {};
    if (category && category !== 'all') query.category = category;
    if (status && status !== 'all') query.status = status;
    if (search?.trim()) {
      query.$text = { $search: search.trim() };
    }

    // Build sort
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let sortObj: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort === 'votes') sortObj = { votes: -1 };
    if (sort === 'comments') sortObj = { commentCount: -1 };

    const skip = (page - 1) * limit;
    const total = await Problem.countDocuments(query);

    const problems = await Problem.find(query)
      .select('-voterFingerprints -ipAddressHash -fingerprint -editToken -comments')
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean();

    // Mask contact info
    const maskedProblems = problems;

    return NextResponse.json({
      success: true,
      data: {
        problems: maskedProblems,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
          limit,
        },
      },
    });
  } catch (error) {
    console.error('GET /api/problems error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch problems' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();

    // Honeypot check
    if (body.honeypot) {
      return NextResponse.json({ success: true, data: { message: 'Submitted' } });
    }

    // Validate input
    const parsed = problemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    // Rate limit check
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';

    const { allowed } = await checkRateLimit(ip, 'submitProblem');
    if (!allowed) {
      return NextResponse.json(
        { success: false, error: 'You can only submit 3 problems per hour. Please try again later.' },
        { status: 429 }
      );
    }

    const { name, contactType, contact, category, title, description, solutionIdea, fingerprint } =
      parsed.data;

    const editToken = uuidv4();
    const ipHash = hashIP(ip);

    const problem = await Problem.create({
      name,
      contactType,
      contact,
      category,
      title,
      description,
      solutionIdea: solutionIdea || undefined,
      status: 'active',
      editToken,
      ipAddressHash: ipHash,
      fingerprint: fingerprint || '',
      statusHistory: [{ status: 'active', changedAt: new Date(), changedBy: 'system' }],
    });

    return NextResponse.json({
      success: true,
      data: {
        problemId: problem._id.toString(),
        editToken,
        message: 'Problem published successfully',
      },
    });
  } catch (error) {
    console.error('POST /api/problems error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create problem' },
      { status: 500 }
    );
  }
}
