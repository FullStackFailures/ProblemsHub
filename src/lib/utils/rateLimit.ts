import mongoose, { Schema, Document } from 'mongoose';
import connectDB from '../db';
import { RATE_LIMITS } from '../constants';
import crypto from 'crypto';

interface IRateLimit extends Document {
  ipHash: string;
  action: string;
  count: number;
  expiresAt: Date;
}

const RateLimitSchema = new Schema<IRateLimit>({
  ipHash: { type: String, required: true },
  action: { type: String, required: true },
  count: { type: Number, default: 1 },
  expiresAt: { type: Date, required: true },
});

RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
RateLimitSchema.index({ ipHash: 1, action: 1 }, { unique: true });

const RateLimitModel =
  mongoose.models.RateLimit || mongoose.model<IRateLimit>('RateLimit', RateLimitSchema);

export function hashIP(ip: string): string {
  return crypto.createHash('sha256').update(ip + 'problemshub_salt').digest('hex');
}

export async function checkRateLimit(
  ip: string,
  action: 'submitProblem' | 'addComment' | 'vote'
): Promise<{ allowed: boolean; remaining: number }> {
  
  // ✅ BYPASS FOR LOCAL TESTING
  // This ensures that when you are running on localhost, you never hit a rate limit.
  if (process.env.NODE_ENV === 'development') {
    return { allowed: true, remaining: 999 };
  }

  await connectDB();

  const limit = RATE_LIMITS[action];
  const ipHash = hashIP(ip);
  const now = new Date();

  try {
    const result = await RateLimitModel.findOneAndUpdate(
      { ipHash, action },
      {
        $inc: { count: 1 },
        // ✅ FIXED: Using $setOnInsert instead of $set
        // This sets the expiration ONLY when the document is first created.
        // It prevents the "lockout" window from moving forward every time you try to click.
        $setOnInsert: {
          expiresAt: new Date(now.getTime() + limit.windowMs),
        },
      },
      {
        new: true,
        upsert: true,
      }
    );

    if (!result) {
      return { allowed: true, remaining: limit.maxRequests - 1 };
    }

    if (result.count > limit.maxRequests) {
      return { allowed: false, remaining: 0 };
    }

    return {
      allowed: true,
      remaining: limit.maxRequests - result.count,
    };

  } catch (error) {
    // On error, allow the request so users aren't blocked by a DB glitch
    console.error('Rate limit error:', error);
    return { allowed: true, remaining: limit.maxRequests };
  }
}