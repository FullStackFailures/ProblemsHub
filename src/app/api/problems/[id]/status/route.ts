import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';
import { statusUpdateSchema } from '@/lib/utils/validation';
import mongoose from 'mongoose';

const TRANSITIONS: Record<string, string[]> = {
  active: ['building', 'solved', 'closed'],
  building: ['solved', 'closed'],
  solved: ['closed'],
  closed: [],
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid problem id' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const parsed = statusUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { token, status } = parsed.data;

    const problem = await Problem.findById(params.id);
    if (!problem) {
      return NextResponse.json(
        { success: false, error: 'Problem not found' },
        { status: 404 }
      );
    }

    if (problem.editToken !== token) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 403 }
      );
    }

    if (!TRANSITIONS[problem.status].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status transition' },
        { status: 400 }
      );
    }

    if (problem.status === status) {
      return NextResponse.json({
        success: true,
        data: { status, message: 'No change needed' },
      });
    }

    await Problem.findByIdAndUpdate(params.id, {
      $set: { status },
      $push: {
        statusHistory: {
          status,
          changedAt: new Date(),
          changedBy: 'owner',
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: { status, message: 'Status updated successfully' },
    });
  } catch (error) {
    console.error('PATCH status error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update status' },
      { status: 500 }
    );
  }
}