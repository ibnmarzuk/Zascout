import React from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { 
  Folder, Target, Gift, Briefcase, Award, 
  Calendar, Zap, TrendingUp, ArrowRight, Activity, Bookmark
} from "lucide-react";
import { useOpportunities, Opportunity } from "../../hooks/useOpportunities";
import { cn } from "../../lib/utils";

export default function Overview() {
  const { user } = useAuth();
  const { opportunities, loading } = useOpportunities();

  const quests = opportunities.filter(o => o.type === "quest");
  const bounties = opportunities.filter(o => o.type === "bounty");
  const gigs = opportunities.filter(o => o.type === "gig");
  const grants = opportunities.filter(o => o.type === "grant");
  const events = opportunities.filter(o => o.type === "event");

  // Get most recent 4 non-event opportunities
  const recentOpps = opportunities
    .filter(o => o.type !== "event")
    .slice(0, 4);
    
  // Get upcoming 2 events
  const upcomingEvents = events.slice(0, 2);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Welcome Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 flex justify-between items-start">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] || user?.username} 👋
            </h1>
            <p className="text-slate-400 text-lg">Here's what's happening in the Zero Authority ecosystem today.</p>
          </div>
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            {user?.walletAddress ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                Wallet Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-medium border border-amber-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                No Wallet
              </span>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-8 relative z-10">
          <Link to="/opportunities" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 hover:bg-slate-100 font-medium rounded-xl transition-colors shadow-sm">
            <Folder size={18} /> Browse Opportunities
          </Link>
          <Link to="/events" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 font-medium rounded-xl transition-colors">
            <Calendar size={18} /> View Events
          </Link>
          <Link to="/saved" className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 font-medium rounded-xl transition-colors">
            <Bookmark size={18} /> Saved
          </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard label="Total Opps" value={loading ? "-" : opportunities.length.toString()} icon={<Activity className="text-cyan-400"/>} />
        <StatCard label="Active Quests" value={loading ? "-" : quests.length.toString()} icon={<Target className="text-blue-400"/>} />
        <StatCard label="Available Grants" value={loading ? "-" : grants.length.toString()} icon={<Award className="text-amber-400"/>} />
        <StatCard label="Available Gigs" value={loading ? "-" : gigs.length.toString()} icon={<Briefcase className="text-emerald-400"/>} />
        <StatCard label="Active Bounties" value={loading ? "-" : bounties.length.toString()} icon={<Gift className="text-purple-400"/>} />
        <StatCard label="Upcoming Events" value={loading ? "-" : events.length.toString()} icon={<Calendar className="text-rose-400"/>} />
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Opportunities */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-cyan-400" size={20} />
              Recent Opportunities
            </h2>
            <Link to="/opportunities" className="text-sm font-medium text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {loading ? (
              [1, 2, 3, 4].map(i => <div key={i} className="h-48 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />)
            ) : recentOpps.length > 0 ? (
              recentOpps.map(op => <MiniOppCard key={op.id} op={op} />)
            ) : (
              <div className="sm:col-span-2 p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-500">
                No opportunities found.
              </div>
            )}
          </div>
        </section>

        {/* Sidebar Column */}
        <div className="space-y-8">
          {/* Recommended (Coming Soon) */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="text-cyan-400" size={20} />
              AI Recommendations
            </h2>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                  <Zap className="text-slate-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white">Smart Match</h3>
                  <p className="text-sm text-slate-400">Powered by Gemini AI</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                AI Scout recommendations will be available in the next release. Prepare for hyper-personalized matches!
              </p>
              <Link to="/scout" className="inline-flex items-center justify-center w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-colors">
                Preview AI Scout
              </Link>
            </div>
          </section>

          {/* Upcoming Events */}
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="text-rose-400" size={20} />
                Upcoming Events
              </h2>
            </div>
            <div className="space-y-4">
              {loading ? (
                [1, 2].map(i => <div key={i} className="h-24 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse" />)
              ) : upcomingEvents.length > 0 ? (
                upcomingEvents.map(event => (
                  <div key={event.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 hover:border-slate-700 transition-colors flex gap-4 items-center">
                    <div className="flex flex-col items-center justify-center w-14 h-14 bg-rose-500/10 rounded-xl text-rose-400 shrink-0 border border-rose-500/20">
                      <span className="text-xs font-bold uppercase">{new Date(event.date || event.deadline).toLocaleDateString(undefined, { month: 'short' })}</span>
                      <span className="text-lg font-black leading-none">{new Date(event.date || event.deadline).getDate()}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-white truncate">{event.title}</h4>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{event.organization}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 text-sm">
                  No upcoming events.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="text-slate-500 text-sm font-medium">{label}</div>
        <div className="p-1.5 bg-slate-950 rounded-lg border border-slate-800">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

const MiniOppCard: React.FC<{ op: Opportunity }> = ({ op }) => {
  const typeColors = {
    quest: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    bounty: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    gig: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    grant: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    event: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 hover:shadow-lg hover:shadow-cyan-900/10 transition-all flex flex-col h-full group">
      <div className="flex justify-between items-start mb-3">
        <span className={cn("px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border", typeColors[op.type])}>
          {op.type}
        </span>
        {op.reward && (
          <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
            <Zap size={12} /> {op.reward}
          </span>
        )}
      </div>
      <h3 className="font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">{op.title}</h3>
      <p className="text-xs text-slate-400 mb-4">{op.organization}</p>
      
      <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-3">
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Calendar size={12} />
          {new Date(op.deadline).toLocaleDateString()}
        </span>
        <button className="text-xs font-medium text-white hover:text-cyan-400 transition-colors">
          View Details →
        </button>
      </div>
    </div>
  );
};
