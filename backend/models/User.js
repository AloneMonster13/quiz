import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: any[];
  createdAt: Date;
  hasPlayed: boolean;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  score: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 0 },
  percentage: { type: Number, default: 0 },
  answers: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now },
  hasPlayed: { type: Boolean, default: false },
});

export const User = mongoose.model<IUser>("User", UserSchema);
