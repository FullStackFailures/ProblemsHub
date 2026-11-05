import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem, { IProblem } from '@/lib/models/Problem';

export async function GET(
  _request: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    await connectDB();

    // ✅ token validation
    if (!params.token || params.token.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 400 }
      );
    }

    const problem = await Problem.findOne({ editToken: params.token })
      .select('_id title status category createdAt')
      .lean<Pick<IProblem, '_id' | 'title' | 'status' | 'category' | 'createdAt'>>();

    if (!problem) {
      return NextResponse.json(
        { success: false, error: 'Not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        ...problem,
        _id: problem._id.toString(),
      },
    });
  } catch (error) {
    console.error('GET /api/edit/[token] error:', error);
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    );
  }
}