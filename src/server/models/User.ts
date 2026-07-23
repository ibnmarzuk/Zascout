import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // optional because of wallet login
  walletAddress: { type: String },
  country: { type: String },
  discord: { type: String },
  xUsername: { type: String },
  
  // Onboarding preferences
  contributorType: { type: String },
  interests: [{ type: String }],
  experienceLevel: { type: String },
  preferredRewards: [{ type: String }],
  skills: [{ type: String }],

  savedOpportunities: [{ type: String }],
  
  hasCompletedOnboarding: { type: Boolean, default: false },
}, { timestamps: true });

export const User = mongoose.model("User", UserSchema);
