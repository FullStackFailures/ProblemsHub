import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';

export async function GET() {
  try {
    await connectDB();

    const [statusCounts, categoryCounts, totals] = await Promise.all([
      Problem.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Problem.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      Problem.aggregate([
        {
          $group: {
            _id: null,
            totalVotes: { $sum: '$votes' },
            totalComments: { $sum: '$commentCount' },
          },
        },
      ]),
    ]);

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentProblems = await Problem.countDocuments({ createdAt: { $gte: oneDayAgo } });

    const statusMap: Record<string, number> = {};
    statusCounts.forEach((s) => { statusMap[s._id] = s.count; });

    const categoryMap: Record<string, number> = {};
    categoryCounts.forEach((c) => { categoryMap[c._id] = c.count; });

    const totalProblems = Object.values(statusMap).reduce((a, b) => a + b, 0);

    return NextResponse.json({
      success: true,
      data: {
        totalProblems,
        activeProblems: statusMap.active || 0,
        beingBuilt: statusMap.building || 0,
        solved: statusMap.solved || 0,
        closed: statusMap.closed || 0,
        totalVotes: totals[0]?.totalVotes || 0,
        totalComments: totals[0]?.totalComments || 0,
        recentProblems,
        categoryCounts: categoryMap,
      },
    });
  } catch (error) {
    console.error('GET /api/stats error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch stats' }, { status: 500 });
  }
}
