import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import SupportSubmission from '@/lib/models/SupportSubmission';

export const dynamic = 'force-dynamic';

type SupportSubmissionLean = {
  _id: mongoose.Types.ObjectId;
  kind: 'bug' | 'request';
  title: string;
  payload: Record<string, string>;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: Date;
  updatedAt: Date;
};

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { kind, title, payload } = body;

    if (kind !== 'bug' && kind !== 'request') {
      return NextResponse.json(
        { success: false, error: 'Invalid submission kind' },
        { status: 400 }
      );
    }

    if (!title || typeof title !== 'string' || title.trim().length < 3) {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      );
    }

    if (!payload || typeof payload !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Payload is required' },
        { status: 400 }
      );
    }

    const submission = await SupportSubmission.create({
      kind,
      title: title.trim(),
      payload,
      status: 'new',
    });

    return NextResponse.json({
      success: true,
      data: {
        id: submission._id.toString(),
        message: 'Submission saved successfully',
      },
    });
  } catch (error) {
    console.error('POST /api/support/submissions error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save submission' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const kind = searchParams.get('kind');
    const status = searchParams.get('status');

    const query: Record<string, string> = {};

    if (kind && kind !== 'all') query.kind = kind;
    if (status && status !== 'all') query.status = status;

    const rawSubmissions = await SupportSubmission.find(query)
      .sort({ createdAt: -1 })
      .lean();

    const submissions = rawSubmissions as unknown as SupportSubmissionLean[];

    return NextResponse.json({
      success: true,
      data: {
        submissions: submissions.map((item) => ({
          ...item,
          _id: item._id.toString(),
          createdAt: item.createdAt.toISOString(),
          updatedAt: item.updatedAt.toISOString(),
        })),
      },
    });
  } catch (error) {
    console.error('GET /api/support/submissions error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing id or status' },
        { status: 400 }
      );
    }

    if (!['new', 'reviewed', 'resolved'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status' },
        { status: 400 }
      );
    }

    const updated = await SupportSubmission.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: updated._id.toString(),
        status: updated.status,
      },
    });
  } catch (error) {
    console.error('PATCH /api/support/submissions error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update status' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing id' },
        { status: 400 }
      );
    }

    const deleted = await SupportSubmission.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Deleted successfully',
    });
  } catch (error) {
    console.error('DELETE /api/support/submissions error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete' },
      { status: 500 }
    );
  }
}
