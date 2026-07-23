import { Router } from "express";
import { searchOpportunities, getAllOpportunities } from "../data/opportunities.js";

export const opportunitiesRouter = Router();

opportunitiesRouter.get("/", (req, res) => {
  try {
    const { q, type } = req.query;
    
    if (q || type) {
      const results = searchOpportunities(q as string, type as string);
      return res.json(results);
    }
    
    res.json(getAllOpportunities());
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    res.status(500).json({ error: "Failed to fetch opportunities" });
  }
});
