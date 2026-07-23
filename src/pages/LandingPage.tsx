import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Bot, Target, Briefcase, Gift, Calendar, ShieldCheck, Zap, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-32 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950"></div>
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium border border-cyan-500/20"
          >
            <Zap size={14} className="fill-cyan-400" />
            Zero Authority DAO BuildSprint
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Discover Web3 Opportunities <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Powered by AI
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Instantly discover Quests, Bounties, Gigs, and Grants from the Zero Authority DAO ecosystem matched perfectly to your skills using intelligent AI matchmaking.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {user ? (
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-base font-medium text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5"
              >
                Explore Opportunities
                <ArrowRight size={18} />
              </Link>
            ) : (
              <Link 
                to="/signup"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-base font-medium text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5"
              >
                Sign Up to Start
                <ArrowRight size={18} />
              </Link>
            )}
            <Link 
              to="/scout" 
              className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-8 py-4 text-base font-medium text-white hover:bg-white/10 transition-colors"
            >
              Try AI Scout
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trusted Ecosystem */}
      <section className="border-y border-white/5 bg-white/[0.02] py-10">
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale">
          <div className="flex items-center gap-2 text-xl font-bold"><ShieldCheck /> Zero Authority DAO</div>
          <div className="flex items-center gap-2 text-xl font-bold"><Bot /> AI Powered</div>
          <div className="flex items-center gap-2 text-xl font-bold"><Target /> Web3 Native</div>
        </div>
      </section>

      {/* Features */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">Everything you need to contribute</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">One unified platform for discovering every type of opportunity across the ecosystem.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<Bot className="text-cyan-400" size={32} />}
            title="AI Scout"
            description="Personalised opportunity recommendations based on your unique skills and interests."
          />
          <FeatureCard 
            icon={<Target className="text-blue-400" size={32} />}
            title="Quests"
            description="Discover beginner-friendly tasks and ecosystem quests to start building your reputation."
          />
          <FeatureCard 
            icon={<Gift className="text-purple-400" size={32} />}
            title="Bounties"
            description="Find high-value technical and creative bounties matching your expertise."
          />
          <FeatureCard 
            icon={<Briefcase className="text-emerald-400" size={32} />}
            title="Gigs"
            description="Access professional, long-term freelance and full-time opportunities."
          />
          <FeatureCard 
            icon={<Zap className="text-amber-400" size={32} />}
            title="Grants"
            description="Secure funding for your next big idea or public goods infrastructure project."
          />
          <FeatureCard 
            icon={<Calendar className="text-rose-400" size={32} />}
            title="Events"
            description="Stay updated on community calls, hackathons, and global networking events."
          />
        </div>
      </section>

      {/* How it Works */}
      <section className="rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-white/5 p-12 lg:p-20 text-center space-y-16">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">How ZAScout Works</h2>
          <p className="text-slate-400">Three simple steps to finding your next contribution.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -translate-y-1/2"></div>
          
          <Step number="01" title="Connect Wallet" desc="Sign in securely using your Web3 wallet." />
          <Step number="02" title="Consult AI Scout" desc="Tell the AI what you're good at and what you want to build." />
          <Step number="03" title="Discover & Apply" desc="Get instantly matched with live ecosystem opportunities." />
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center space-y-8 pb-20">
        <h2 className="text-4xl font-bold">Ready to start building?</h2>
        <p className="text-xl text-slate-400">Join the Zero Authority ecosystem today.</p>
        <div className="pt-4">
          {user ? (
            <Link to="/dashboard" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-medium text-slate-900 hover:bg-slate-100 transition-colors">
              Go to Dashboard
            </Link>
          ) : (
            <Link to="/signup" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-medium text-slate-900 hover:bg-slate-100 transition-colors">
              Create an Account
            </Link>
          )}
        </div>
      </section>

      <footer className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <Compass size={20} />
          <span className="font-semibold text-slate-300">ZAScout DAO</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">API</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">X / Twitter</a>
        </div>
        <div>© 2026 Zero Authority DAO</div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
      <div className="mb-4 inline-flex p-3 rounded-xl bg-slate-900 shadow-inner group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-950 border-2 border-cyan-500/30 text-cyan-400 font-mono font-bold text-xl shadow-[0_0_30px_rgba(6,182,212,0.2)]">
        {number}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-slate-400 max-w-[250px]">{desc}</p>
    </div>
  );
}
