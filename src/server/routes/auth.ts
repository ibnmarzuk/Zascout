import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

export const authRouter = Router();

const generateToken = (userId: string) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || "default_secret", { expiresIn: "7d" });
};

authRouter.post("/register", async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ error: "Email or username already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      username,
      email,
      password: hashedPassword
    });

    await user.save();

    const token = generateToken(user._id.toString());
    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" });

    res.json({ message: "Registration successful", user: { id: user._id, name: user.name, hasCompletedOnboarding: user.hasCompletedOnboarding } });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ error: "Failed to register" });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateToken(user._id.toString());
    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" });

    res.json({ message: "Login successful", user: { id: user._id, name: user.name, hasCompletedOnboarding: user.hasCompletedOnboarding } });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ error: "Failed to login" });
  }
});

authRouter.post("/wallet-login", async (req, res) => {
  try {
    const { address } = req.body;
    if (!address) return res.status(400).json({ error: "Address required" });

    let user = await User.findOne({ walletAddress: address });
    
    if (!user) {
      // Auto-register for wallet login
      user = new User({
        name: "Web3 Contributor",
        username: "user_" + address.substring(2, 8),
        email: `${address}@zascout.local`, // placeholder
        walletAddress: address
      });
      await user.save();
    }

    const token = generateToken(user._id.toString());
    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" });

    res.json({ message: "Wallet login successful", user: { id: user._id, name: user.name, hasCompletedOnboarding: user.hasCompletedOnboarding } });
  } catch (error) {
    console.error("Wallet Login Error:", error);
    res.status(500).json({ error: "Failed to login with wallet" });
  }
});

authRouter.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  try {
    const userId = (req as any).userId;
    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});
