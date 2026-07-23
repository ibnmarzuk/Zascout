import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useOpportunities, useSavedOpportunities, Opportunity } from "../hooks/useOpportunities";
import { Search, Filter, Bookmark, ExternalLink, Calendar as CalendarIcon, Clock, Briefcase, Zap, Target } from "lucide-react";
import { cn } from "../lib/utils";

const TABS = [
  { id: "all", label: "All Opportunities" },
  { id: "quest", label: "Quests" },
  { id: "bounty", label: "Bounties" },
  { id: "gig", label: "Gigs" },
  { id: "grant", label: "Grants" },
  { id: "event", label: "Events" },
];

export default function Dashboard({ type = "all" }: { type?: string }) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeType, setActiveType] = useState(type);
  
  // Sync prop changes
  useEffect(() => {
    setActiveType(type);
  }, [type]);

  // Debounce search
  useState(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const { opportunities, loading, error } = useOpportunities(debouncedSearch, activeType);
  const { toggleSaved, isSaved } = useSavedOpportunities();

  const getPageTitle = () => {
    switch (activeType) {
      case "quest": return "Ecosystem Quests";
      case "bounty": return "Available Bounties";
      case "gig": return "Open Gigs";
      case "grant": return "Funding & Grants";
      case "event": return "Upcoming Events";
      default: return "All Opportunities";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">{getPageTitle()}</h1>
        <p className="text-slate-400">Discover and apply for opportunities across the ecosystem.</p>
      </header>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text"
            placeholder="Search by title, description, or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
          />
        </div>
        <div className="flex gap-2 shrink-0">
          <button className="flex items-center gap-2 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors">
            <Filter size={16} /> Filters
          </button>
          <select className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-colors appearance-none cursor-pointer">
            <option>Sort by: Newest</option>
            <option>Sort by: Oldest</option>
            <option>Sort by: Highest Reward</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl">
          {error}
        </div>
      ) : opportunities.length === 0 ? (
        <div className="text-center py-24 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800">
          <Briefcase className="mx-auto h-12 w-12 text-slate-600 mb-4" />
          <h3 className="text-lg font-medium text-white">No opportunities found</h3>
          <p className="text-slate-400 mt-1">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map(op => (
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

export function OpportunityCard({ opportunity: op, isSaved, onToggleSave }: { key?: React.Key; opportunity: Opportunity, isSaved: boolean, onToggleSave: () => void }) {
  const isEvent = op.type === 'event';
  
  const typeColors = {
    quest: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    bounty: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    gig: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    grant: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    event: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  };

  return (
    <div className="group relative flex flex-col bg-slate-900 rounded-2xl border border-slate-800 p-6 hover:border-slate-700 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <span className={cn("px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-md border", typeColors[op.type])}>
          {op.type}
        </span>
        <button 
          onClick={onToggleSave}
          className="text-slate-500 hover:text-cyan-400 transition-colors"
        >
          <Bookmark size={20} className={cn(isSaved && "fill-cyan-400 text-cyan-400")} />
        </button>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-cyan-400 transition-colors">
        {op.title}
      </h3>
      
      <div className="text-sm font-medium text-slate-400 mb-4">{op.organization}</div>
      
      <p className="text-sm text-slate-500 line-clamp-3 mb-6 flex-1">
        {op.description}
      </p>
      
      <div className="space-y-3 mt-auto pt-4 border-t border-slate-800">
        {op.reward && (
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
            <Zap size={16} />
            {op.reward}
          </div>
        )}
        
        <div className="flex items-center gap-4 text-xs text-slate-500">
          {isEvent ? (
             <div className="flex items-center gap-1.5">
               <CalendarIcon size={14} />
               {new Date(op.date || op.deadline).toLocaleDateString()}
             </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              Due {new Date(op.deadline).toLocaleDateString()}
            </div>
          )}
          
          {op.difficulty && (
            <div className="flex items-center gap-1.5">
              <Target size={14} />
              {op.difficulty}
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 pt-2">
          {op.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
          {op.tags.length > 3 && (
            <span className="text-xs text-slate-500 py-1">+{op.tags.length - 3}</span>
          )}
        </div>

        <div className="flex items-center gap-2 pt-4">
          <button className="flex-1 bg-white hover:bg-slate-100 text-slate-900 font-medium py-2 rounded-xl text-sm transition-colors">
            Apply Now
          </button>
          <button className="p-2 border border-slate-800 hover:bg-slate-800 rounded-xl text-slate-400 transition-colors" title="Share">
            <ExternalLink size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
