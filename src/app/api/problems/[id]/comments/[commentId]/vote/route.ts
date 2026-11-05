import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import Problem, { IComment } from '@/lib/models/Problem';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; commentId: string } }
) {
  try {
    await connectDB();

    const body = await request.json();
    const { fingerprint } = body;

    if (!fingerprint || typeof fingerprint !== 'string' || fingerprint.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Fingerprint required' },
        { status: 400 }
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(params.id) ||
      !mongoose.Types.ObjectId.isValid(params.commentId)
    ) {
      return NextResponse.json(
        { success: false, error: 'Invalid problem or comment id' },
        { status: 400 }
      );
    }

    const updated = await Problem.findOneAndUpdate(
      {
        _id: params.id,
        'comments._id': params.commentId,
        'comments.voterFingerprints': { $ne: fingerprint },
      },
      {
        $inc: { 'comments.$.votes': 1 },
        $push: { 'comments.$.voterFingerprints': fingerprint },
      },
      { new: true }
    );

    if (!updated) {
      const problem = await Problem.findById(params.id).select('comments._id');
      if (!problem) {
        return NextResponse.json(
          { success: false, error: 'Problem not found' },
          { status: 404 }
        );
      }



      const commentExists = (problem.comments as IComment[]).some((c) =>
        c._id.toString() === params.commentId
      );



      if (!commentExists) {
        return NextResponse.json(
          { success: false, error: 'Comment not found' },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { success: false, error: 'You have already voted on this comment' },
        { status: 409 }
      );
    }



    const comment = (updated.comments as IComment[]).find((c) =>
      c._id.toString() === params.commentId
    );



    return NextResponse.json({
      success: true,
      data: { votes: comment?.votes ?? 0 },
    });
  } catch (error) {
    console.error('POST comment vote error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to record vote' },
      { status: 500 }
    );
  }
}