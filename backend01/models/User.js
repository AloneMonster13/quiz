import mongoose from "mongoose";

export interface IUser extends mongoose.Document {
  email: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: string[]; // store user’s answers
  createdAt: Date;
}

const userSchema = new mongoose.Schema<IUser>({
  email: { type: String, required: true, unique: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  percentage: { type: Number, required: true },
  answers: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model<IUser>("User", userSchema);
