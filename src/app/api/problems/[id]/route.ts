import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem, { IProblem } from '@/lib/models/Problem';
import mongoose from 'mongoose';


export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    // ✅ Validate ID
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid problem id' },
        { status: 400 }
      );
    }

    const problem = await Problem.findById(params.id)
      .select('-voterFingerprints -ipAddressHash -fingerprint -editToken -comments.voterFingerprints')
      .lean<IProblem>();

    if (!problem) {
      return NextResponse.json(
        { success: false, error: 'Problem not found' },
        { status: 404 }
      );
    }

    // ✅ Safe fire-and-forget
    void Problem.findByIdAndUpdate(params.id, {
      $inc: { viewCount: 1 },
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      data: {
        ...problem,
        contact: problem.contact,
      },
    });
  } catch (error) {
    console.error('GET /api/problems/[id] error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch problem' },
      { status: 500 }
    );
  }
}