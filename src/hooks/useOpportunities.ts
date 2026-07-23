import { useState, useEffect } from "react";
import { authFetch } from "../lib/api";

export interface Opportunity {
  id: string;
  type: 'quest' | 'bounty' | 'gig' | 'grant' | 'event';
  title: string;
  description: string;
  organization: string;
  reward: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Expert';
  deadline: string;
  tags: string[];
  url?: string;
  date?: string;
}

export function useOpportunities(query?: string, type?: string) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOpportunities = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = new URL("/api/opportunities", window.location.origin);
        if (query) url.searchParams.append("q", query);
        if (type && type !== "all") url.searchParams.append("type", type);

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch opportunities");
        const data = await res.json();
        setOpportunities(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, [query, type]);

  return { opportunities, loading, error };
}

export function useSavedOpportunities() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await authFetch("/api/user/saved");
        if (res.ok) {
          const data = await res.json();
          setSavedIds(data.savedIds || []);
        } else {
          // fallback to local storage
          const saved = localStorage.getItem("savedOpportunities");
          if (saved) setSavedIds(JSON.parse(saved));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSaved();
  }, []);

  const toggleSaved = async (id: string) => {
    // Optimistic update
    const isCurrentlySaved = savedIds.includes(id);
    setSavedIds(prev => isCurrentlySaved ? prev.filter(i => i !== id) : [...prev, id]);

    try {
      const res = await authFetch("/api/user/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ opportunityId: id })
      });
      if (res.ok) {
        const data = await res.json();
        setSavedIds(data.savedIds);
      } else {
        throw new Error("Failed to sync");
      }
    } catch (e) {
      console.error("Failed to toggle saved in DB. Updating local storage fallback.");
      const next = isCurrentlySaved ? savedIds.filter(i => i !== id) : [...savedIds, id];
      localStorage.setItem("savedOpportunities", JSON.stringify(next));
    }
  };

  const isSaved = (id: string) => savedIds.includes(id);

  return { savedIds, toggleSaved, isSaved, loading };
}
