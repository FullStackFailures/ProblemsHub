import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import Problem from '@/lib/models/Problem';

export interface ProblemDetails {
  _id: string;
  name: string;
  contactType: 'email' | 'phone' | 'instagram';
  contact: string;
  category: string;
  title: string;
  description: string;
  solutionIdea?: string;
  status: 'active' | 'building' | 'solved' | 'closed';
  votes: number;
  viewCount: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

type ProblemLean = {
  _id: mongoose.Types.ObjectId;
  name: string;
  contactType: 'email' | 'phone' | 'instagram';
  contact: string;
  category: string;
  title: string;
  description: string;
  solutionIdea?: string;
  status: 'active' | 'building' | 'solved' | 'closed';
  votes: number;
  viewCount: number;
  commentCount: number;
  createdAt: Date;
  updatedAt: Date;
};

export async function getProblemById(id: string): Promise<ProblemDetails | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  await connectDB();

  const problem = await Problem.findById(id)
    .select(
      '-voterFingerprints -ipAddressHash -fingerprint -editToken -comments.voterFingerprints'
    )
    .lean<ProblemLean>();

  if (!problem) return null;

  return {
    ...problem,
    _id: problem._id.toString(),
    createdAt: problem.createdAt.toISOString(),
    updatedAt: problem.updatedAt.toISOString(),
  };
}

export interface ProblemSummary {
  _id: string;
  name: string;
  contactType: 'email' | 'phone' | 'instagram';
  contact: string;
  category: string;
  title: string;
  description: string;
  status: 'active' | 'building' | 'solved' | 'closed';
  votes: number;
  commentCount: number;
  createdAt: string;
}

/** Most-voted problems, used by the home page hero and Top 10 rail. */
export async function getTopProblems(limit = 10): Promise<ProblemSummary[]> {
  await connectDB();

  const rows = await Problem.find({ status: { $ne: 'closed' } })
    .select('name contactType contact category title description status votes commentCount createdAt')
    .sort({ votes: -1, commentCount: -1, createdAt: -1 })
    .limit(limit)
    .lean<ProblemLean[]>();

  return rows.map((p) => ({
    _id: p._id.toString(),
    name: p.name,
    contactType: p.contactType,
    contact: p.contact,
    category: p.category,
    title: p.title,
    description: p.description,
    status: p.status,
    votes: p.votes,
    commentCount: p.commentCount,
    createdAt: p.createdAt.toISOString(),
  }));
}
