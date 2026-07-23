import { Router } from "express";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

export const userRouter = Router();

userRouter.use(requireAuth);

userRouter.post("/onboarding", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { contributorType, interests, experienceLevel, preferredRewards, skills } = req.body;

    await User.findByIdAndUpdate(userId, {
      contributorType,
      interests,
      experienceLevel,
      preferredRewards,
      skills,
      hasCompletedOnboarding: true
    });

    res.json({ message: "Onboarding completed" });
  } catch (error) {
    res.status(500).json({ error: "Failed to save preferences" });
  }
});

userRouter.put("/profile", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const updates = req.body;
    
    // Disallow password updates through this generic route
    delete updates.password;

    const user = await User.findByIdAndUpdate(userId, updates, { new: true }).select("-password");
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});

userRouter.get("/saved", async (req, res) => {
  try {
    const userId = (req as any).userId;
    const user = await User.findById(userId);
    res.json({ savedIds: user?.savedOpportunities || [] });
  } catch (error) {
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

    const user = await User.findById(userId);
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
    res.status(500).json({ error: "Failed to toggle saved opportunity" });
  }
});
