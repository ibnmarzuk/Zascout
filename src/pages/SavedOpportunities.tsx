import React from "react";
import { useOpportunities, useSavedOpportunities } from "../hooks/useOpportunities";
import { OpportunityCard } from "./Dashboard";
import { BookmarkX } from "lucide-react";

export default function SavedOpportunities() {
  const { opportunities, loading } = useOpportunities();
  const { savedIds, toggleSaved, isSaved } = useSavedOpportunities();

  const savedOpps = opportunities.filter(op => savedIds.includes(op.id));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-white">Saved Opportunities</h1>
        <p className="text-slate-400">Keep track of the quests, bounties, and gigs you want to pursue.</p>
      </header>

      {loading ? (
        <div className="flex justify-center py-12">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
        </div>
      ) : savedOpps.length === 0 ? (
        <div className="text-center py-24 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800">
          <BookmarkX className="mx-auto h-12 w-12 text-slate-600 mb-4" />
          <h3 className="text-lg font-medium text-white">No saved opportunities</h3>
          <p className="text-slate-400 mt-1">Explore the dashboard to find and save opportunities.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedOpps.map(op => (
            <OpportunityCard 
              key={op.id} 
              opportunity={op} 
              isSaved={isSaved(op.id)}
              onToggleSave={() => toggleSaved(op.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
