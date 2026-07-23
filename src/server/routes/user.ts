import { Router } from "express";
import mongoose from "mongoose";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

export const userRouter = Router();

userRouter.use(requireAuth);

async function findUserByIdentifier(userId: string) {
  if (!userId) return null;
  if (mongoose.Types.ObjectId.isValid(userId)) {
    const user = await User.findById(userId);
    if (user) return user;
  }
  return await User.findOne({
    $or: [
      { email: userId },
      { username: userId },
      { walletAddress: userId }
    ]
  });
}

userRouter.post("/onboarding", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { contributorType, interests, experienceLevel, preferredRewards, skills } = req.body;

    let updatedUser = null;

    if (userId && mongoose.Types.ObjectId.isValid(userId)) {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        {
          contributorType,
          interests,
          experienceLevel,
          preferredRewards,
          skills,
          hasCompletedOnboarding: true
        },
        { new: true }
      );
    }

    if (!updatedUser && userId) {
      updatedUser = await User.findOneAndUpdate(
        { $or: [{ email: userId }, { username: userId }, { walletAddress: userId }] },
        {
          contributorType,
          interests,
          experienceLevel,
          preferredRewards,
          skills,
          hasCompletedOnboarding: true
        },
        { new: true }
      );
    }

    res.json({ message: "Onboarding completed", user: updatedUser });
  } catch (error) {
    console.error("Failed to save preferences:", error);
    res.status(500).json({ error: "Failed to save preferences" });
  }
});

userRouter.put("/profile", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const updates = { ...req.body };
    delete updates.password;

    let user = null;
    if (userId && mongoose.Types.ObjectId.isValid(userId)) {
      user = await User.findByIdAndUpdate(userId, updates, { new: true }).select("-password");
    }
    
    if (!user && userId) {
      user = await User.findOneAndUpdate(
        { $or: [{ email: userId }, { username: userId }, { walletAddress: userId }] },
        updates,
        { new: true }
      ).select("-password");
    }

    res.json({ user });
  } catch (error) {
    console.error("Failed to update profile:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

userRouter.get("/saved", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const user = await findUserByIdentifier(userId);
    res.json({ savedIds: user?.savedOpportunities || [] });
  } catch (error) {
    console.error("Failed to get saved opportunities:", error);
    res.status(500).json({ error: "Failed to get saved opportunities" });
  }
});

userRouter.post("/saved", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { opportunityId } = req.body;
    
    if (!opportunityId) {
      return res.status(400).json({ error: "Opportunity ID required" });
    }

    const user = await findUserByIdentifier(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    let saved = user.savedOpportunities || [];
    if (saved.includes(opportunityId)) {
      saved = saved.filter(id => id !== opportunityId);
    } else {
      saved.push(opportunityId);
    }

    user.savedOpportunities = saved;
    await user.save();

    res.json({ savedIds: saved });
  } catch (error) {
    console.error("Failed to toggle saved opportunity:", error);
    res.status(500).json({ error: "Failed to toggle saved opportunity" });
  }
});

