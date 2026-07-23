import React, { useState } from "react";
import { useOpportunities } from "../../hooks/useOpportunities";
import { Calendar as CalendarIcon, List, Clock, MapPin, ExternalLink } from "lucide-react";

export default function Events() {
  const { opportunities, loading } = useOpportunities("", "event");
  const [view, setView] = useState<"list" | "calendar">("list");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Ecosystem Events</h1>
          <p className="text-slate-400">Discover and register for upcoming events.</p>
        </div>
        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1">
          <button 
            onClick={() => setView("list")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${view === "list" ? "bg-cyan-500 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
          >
            <List size={16} /> List
          </button>
          <button 
            onClick={() => setView("calendar")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${view === "calendar" ? "bg-cyan-500 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
          >
            <CalendarIcon size={16} /> Calendar
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
        </div>
      ) : (
        view === "list" ? (
          <div className="grid gap-4">
            {opportunities.length > 0 ? opportunities.map(event => (
              <div key={event.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row gap-6 hover:border-slate-700 transition-colors">
                <div className="flex flex-col items-center justify-center w-24 h-24 bg-cyan-500/10 rounded-2xl text-cyan-400 shrink-0 border border-cyan-500/20">
                  <span className="text-sm font-bold uppercase">{new Date(event.date || event.deadline).toLocaleDateString(undefined, { month: 'short' })}</span>
                  <span className="text-3xl font-black leading-none">{new Date(event.date || event.deadline).getDate()}</span>
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{event.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5"><Clock size={16} className="text-slate-400"/> {new Date(event.date || event.deadline).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={16} className="text-slate-400"/> {event.location || "Online"}</span>
                  </div>
                </div>
                <div className="flex items-center shrink-0">
                  <button className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-medium rounded-xl transition-colors shadow-lg shadow-cyan-500/20">
                    Register <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-500">
                No events found.
              </div>
            )}
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
            <CalendarIcon size={48} className="mx-auto text-slate-700 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Calendar View Coming Soon</h3>
            <p>We are working on bringing a full calendar experience.</p>
          </div>
        )
      )}
    </div>
  );
}
