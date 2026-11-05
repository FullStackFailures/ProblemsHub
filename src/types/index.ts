export type ContactType = 'email' | 'phone' | 'instagram';
export type ProblemStatus = 'active' | 'building' | 'solved' | 'closed';

export interface Comment {
  _id: string;
  name: string;
  content: string;
  votes: number;
  voterFingerprints?: string[];
  createdAt: string;
  // ✅ ADD THESE
  parentCommentId?: string | null;
  replyToName?: string | null;
}

export interface Problem {
  _id: string;
  name: string;
  contactType: ContactType;
  contact: string;
  category: string;
  title: string;
  description: string;
  solutionIdea?: string;
  status: ProblemStatus;
  votes: number;
  voterFingerprints?: string[];
  viewCount: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

export interface ProblemFormData {
  name: string;
  contactType: ContactType;
  contact: string;
  category: string;
  title: string;
  description: string;
  solutionIdea?: string;
  honeypot?: string;
  fingerprint?: string;
}

export interface PaginationData {
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface StatsData {
  totalProblems: number;
  activeProblems: number;
  beingBuilt: number;
  solved: number;
  totalVotes: number;
  totalComments: number;
  recentProblems: number;
  categoryCounts: Record<string, number>;
}
