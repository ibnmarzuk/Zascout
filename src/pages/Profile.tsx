import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Wallet, ShieldCheck, Zap } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setProfileData(data.user);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading || !profileData) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Your Profile</h1>
        <p className="text-slate-400">View your identity and contributor information.</p>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 shadow-inner">
            <User size={40} className="text-slate-500" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white">{profileData.name}</h2>
            <p className="text-cyan-400 font-medium">@{profileData.username}</p>
            <div className="flex items-center gap-2 text-slate-400 text-sm mt-2">
              <ShieldCheck size={16} className="text-emerald-500" />
              Member since {new Date(profileData.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 mt-12">
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Mail size={14} /> Email Address
              </label>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-slate-300 font-medium">
                {profileData.email || "Not provided"}
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Wallet size={14} /> Connected Wallet
              </label>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-slate-300 font-mono text-sm break-all">
                {profileData.walletAddress || "None connected"}
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Zap size={14} /> Contributor Profile
              </label>
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-6">
                <div>
                  <div className="text-xs font-medium text-slate-500 mb-2">Role</div>
                  <div className="text-slate-300 font-medium">{profileData.contributorType || "Not set"}</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 mb-3">Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {profileData.skills?.map((skill: string) => (
                      <span key={skill} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-xs font-medium rounded-lg text-cyan-400">{skill}</span>
                    ))}
                    {!profileData.skills?.length && <span className="text-slate-500">Not set</span>}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 mb-3">Interests</div>
                  <div className="flex flex-wrap gap-2">
                    {profileData.interests?.map((interest: string) => (
                      <span key={interest} className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-xs font-medium rounded-lg text-purple-400">{interest}</span>
                    ))}
                    {!profileData.interests?.length && <span className="text-slate-500">Not set</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
