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
