import mongoose, { Document, Schema } from 'mongoose';
import { CATEGORY_VALUES } from '../constants';

export interface IComment {
  _id: mongoose.Types.ObjectId;
  name: string;
  content: string;
  votes: number;
  voterFingerprints: string[];
  createdAt: Date;

  // 👉 ADD THESE
  parentCommentId?: string | null;
  replyToName?: string | null;
}

export interface IProblem extends Document {
  name: string;
  contactType: 'email' | 'phone' | 'instagram';
  contact: string;
  category: string;
  title: string;
  description: string;
  solutionIdea?: string;
  status: 'active' | 'building' | 'solved' | 'closed';
  statusHistory: Array<{ status: string; changedAt: Date; changedBy: string }>;
  votes: number;
  voterFingerprints: string[];
  viewCount: number;
  commentCount: number;
  ipAddressHash: string;
  fingerprint: string;
  editToken: string;
  comments: IComment[];
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema = new Schema<IComment>({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  content: { type: String, required: true, minlength: 1, maxlength: 500, trim: true },
  votes: { type: Number, default: 0, min: 0 },
  voterFingerprints: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },

  // 👉 ADD THESE
  parentCommentId: { type: String, default: null },
  replyToName: { type: String, default: null },
});

const ProblemSchema = new Schema<IProblem>(
  {
    name: { type: String, required: true, minlength: 2, maxlength: 50, trim: true },
    contactType: { type: String, required: true, enum: ['email', 'phone', 'instagram'] },
    contact: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (this: IProblem, v: string) {
          if (this.contactType === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
          if (this.contactType === 'phone') return /^\+?[1-9]\d{1,14}$/.test(v);
          if (this.contactType === 'instagram') return /^@?[a-zA-Z0-9._]{1,30}$/.test(v);
          return false;
        },
        message: 'Invalid contact format',
      },
    },
    category: { type: String, required: true, enum: CATEGORY_VALUES },
    title: { type: String, required: true, minlength: 10, maxlength: 100, trim: true },
    description: { type: String, required: true, minlength: 20, trim: true },
    solutionIdea: { type: String, maxlength: 500, trim: true },
    status: { type: String, default: 'active', enum: ['active', 'building', 'solved', 'closed'] },
    statusHistory: [
      {
        status: String,
        changedAt: { type: Date, default: Date.now },
        changedBy: String,
      },
    ],
    votes: { type: Number, default: 0, min: 0 },
    voterFingerprints: { type: [String], default: [] },
    viewCount: { type: Number, default: 0, min: 0 },
    commentCount: { type: Number, default: 0, min: 0 },
    ipAddressHash: { type: String, default: '' },
    fingerprint: { type: String, default: '' },
    editToken: { type: String, required: true, unique: true },
    comments: {
      type: [CommentSchema],
      default: [],
      validate: [(val: any[]) => val.length <= 200, 'Too many comments'],
    },
  },
  { timestamps: true }
);

// Indexes
ProblemSchema.index({ category: 1, createdAt: -1 });
ProblemSchema.index({ category: 1, votes: -1 });
ProblemSchema.index({ status: 1 });
ProblemSchema.index({ createdAt: -1 });
ProblemSchema.index({ votes: -1 });
ProblemSchema.index({ title: 'text', description: 'text' });

const Problem =
  mongoose.models.Problem || mongoose.model<IProblem>('Problem', ProblemSchema);

export default Problem;
