import React from "react";
import { useAuth } from "../../context/AuthContext";
import { User, Lock, Wallet, Bell, Palette } from "lucide-react";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-slate-400">Manage your account preferences and settings.</p>
      </header>

      <div className="grid md:grid-cols-4 gap-8 items-start">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-cyan-500/10 text-cyan-400 font-medium rounded-xl border border-cyan-500/20 text-left transition-colors">
            <User size={18} /> Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 font-medium rounded-xl hover:bg-slate-900 hover:text-white transition-colors text-left">
            <Lock size={18} /> Security
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 font-medium rounded-xl hover:bg-slate-900 hover:text-white transition-colors text-left">
            <Wallet size={18} /> Wallet
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 font-medium rounded-xl hover:bg-slate-900 hover:text-white transition-colors text-left">
            <Bell size={18} /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 font-medium rounded-xl hover:bg-slate-900 hover:text-white transition-colors text-left">
            <Palette size={18} /> Theme
          </button>
        </div>

        <div className="md:col-span-3 space-y-6">
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue={user?.name}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Username</label>
                  <input 
                    type="text" 
                    defaultValue={user?.username}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  defaultValue={user?.email}
                  disabled
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-500 cursor-not-allowed"
                />
              </div>
              <div className="pt-4 flex justify-end">
                <button className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-white font-medium rounded-xl shadow-lg shadow-cyan-500/20 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-white mb-6">Connected Wallet</h2>
            <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500"></div>
                <div>
                  <div className="text-sm font-bold text-white">MetaMask</div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">{user?.walletAddress || "Not connected"}</div>
                </div>
              </div>
              <button className="text-sm font-medium text-slate-400 hover:text-red-400 transition-colors">
                Disconnect
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
