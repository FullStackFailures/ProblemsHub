import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';

export async function getStatsData() {
  await connectDB();

  const [totalProblems, beingBuilt, solved, votesAgg] = await Promise.all([
    Problem.countDocuments(),
    Problem.countDocuments({ status: 'building' }),
    Problem.countDocuments({ status: 'solved' }),
    Problem.aggregate([
      { $group: { _id: null, totalVotes: { $sum: '$votes' } } }
    ]),
  ]);

  const totalVotes = votesAgg[0]?.totalVotes || 0;

  return {
    totalProblems,
    beingBuilt,
    solved,
    totalVotes,
  };
}