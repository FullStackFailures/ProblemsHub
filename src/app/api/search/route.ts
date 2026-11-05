import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';
import { maskContact } from '@/lib/utils/contactMask';

export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!q || q.trim().length < 2) {
      return NextResponse.json({ success: true, data: { problems: [] } });
    }

    const problems = await Problem.find(
      { $text: { $search: q } },
      { score: { $meta: 'textScore' } }
    )
      .select('-voterFingerprints -ipAddressHash -fingerprint -editToken -comments')
      .sort({ score: { $meta: 'textScore' } })
      .limit(limit)
      .lean();

    const masked = problems.map((p) => ({
      ...p,
      contact: maskContact(p.contact, p.contactType),
    }));

    return NextResponse.json({ success: true, data: { problems: masked } });
  } catch (error) {
    console.error('GET /api/search error:', error);
    return NextResponse.json({ success: false, error: 'Search failed' }, { status: 500 });
  }
}
