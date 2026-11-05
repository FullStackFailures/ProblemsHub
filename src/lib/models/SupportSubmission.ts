import mongoose, { Document, Schema } from 'mongoose';

export type SupportSubmissionKind = 'bug' | 'request';
export type SupportSubmissionStatus = 'new' | 'reviewed' | 'resolved';

export interface ISupportSubmission extends Document {
  kind: SupportSubmissionKind;
  title: string;
  payload: Record<string, string>;
  status: SupportSubmissionStatus;
  createdAt: Date;
  updatedAt: Date;
}

const SupportSubmissionSchema = new Schema<ISupportSubmission>(
  {
    kind: {
      type: String,
      required: true,
      enum: ['bug', 'request'],
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    payload: {
      type: Schema.Types.Mixed,
      required: true,
    },
    status: {
      type: String,
      default: 'new',
      enum: ['new', 'reviewed', 'resolved'],
    },
  },
  { timestamps: true }
);

SupportSubmissionSchema.index({ kind: 1, status: 1, createdAt: -1 });

const SupportSubmission =
  mongoose.models.SupportSubmission ||
  mongoose.model<ISupportSubmission>('SupportSubmission', SupportSubmissionSchema);

export default SupportSubmission;
