import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';

export async function getStatsData() {
  await connectDB();

  const [totalProblems, beingBuilt, solved, votesAgg, categoryAgg] = await Promise.all([
    Problem.countDocuments(),
    Problem.countDocuments({ status: 'building' }),
    Problem.countDocuments({ status: 'solved' }),
    Problem.aggregate([{ $group: { _id: null, totalVotes: { $sum: '$votes' } } }]),
    Problem.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
  ]);

  const categoryCounts: Record<string, number> = {};
  categoryAgg.forEach((c: { _id: string; count: number }) => {
    categoryCounts[c._id] = c.count;
  });

  return {
    totalProblems,
    beingBuilt,
    solved,
    totalVotes: votesAgg[0]?.totalVotes || 0,
    categoryCounts,
  };
}

export type SiteStats = Awaited<ReturnType<typeof getStatsData>>;

export const EMPTY_STATS: SiteStats = {
  totalProblems: 0,
  beingBuilt: 0,
  solved: 0,
  totalVotes: 0,
  categoryCounts: {},
};
