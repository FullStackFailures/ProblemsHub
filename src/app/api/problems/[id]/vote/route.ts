import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';
import { checkRateLimit } from '@/lib/utils/rateLimit';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const body = await request.json();
    const { fingerprint } = body;

    if (!fingerprint) {
      return NextResponse.json({ success: false, error: 'Fingerprint required' }, { status: 400 });
    }

    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';

    const { allowed } = await checkRateLimit(ip, 'vote');
    if (!allowed) {
      return NextResponse.json({ success: false, error: 'Rate limit exceeded' }, { status: 429 });
    }

    const problem = await Problem.findById(params.id);
    if (!problem) {
      return NextResponse.json({ success: false, error: 'Problem not found' }, { status: 404 });
    }

    if (problem.voterFingerprints.includes(fingerprint)) {
      return NextResponse.json(
        { success: false, error: 'You have already voted on this problem' },
        { status: 409 }
      );
    }

    problem.voterFingerprints.push(fingerprint);
    problem.votes += 1;
    await problem.save();

    return NextResponse.json({
      success: true,
      data: { votes: problem.votes, message: 'Vote recorded' },
    });
  } catch (error) {
    console.error('POST /api/problems/[id]/vote error:', error);
    return NextResponse.json({ success: false, error: 'Failed to record vote' }, { status: 500 });
  }
}
