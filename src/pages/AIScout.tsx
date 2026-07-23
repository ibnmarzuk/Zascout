import React from "react";
import { Bot, Sparkles, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function AIScout() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 py-12">
      <header className="text-center space-y-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-xl shadow-cyan-500/20 mb-8 relative">
          <Bot size={40} className="text-white" />
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center shadow-lg border border-slate-800">
            <Clock size={16} className="text-amber-400" />
          </div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white">AI Scout</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Intelligent opportunity matchmaking powered by Gemini AI. <br className="hidden sm:block"/>
          We are currently fine-tuning our models to bring you the best personalized recommendations.
        </p>
      </header>

      <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl border border-cyan-500/20 p-10 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>
        <Sparkles className="absolute -top-4 -right-4 text-cyan-500/10 rotate-12" size={150} />
        
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-bold tracking-wider uppercase border border-cyan-500/20">
            Coming Soon
          </div>
          
          <h2 className="text-2xl font-bold text-white">Hyper-Personalized Matching</h2>
          <p className="text-slate-400 max-w-lg mx-auto leading-relaxed">
            Soon, you'll be able to chat with AI Scout using natural language. It will analyze your profile, skills, and interests to instantly retrieve the perfect ecosystem bounties, quests, and gigs.
          </p>

          <div className="pt-6">
            <Link to="/opportunities" className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-medium text-slate-900 shadow-sm hover:bg-slate-100 transition-colors">
              Explore Manually for Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
