import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authFetch } from "../lib/api";

const ROLES = ["Developer", "Designer", "Writer", "Community Manager", "Marketer", "Researcher", "Founder", "Student"];
const INTERESTS = ["Quests", "Bounties", "Grants", "Gigs", "Events", "Governance", "AI", "Education"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const SKILLS = ["Frontend", "Backend", "Solidity", "Rust", "UI Design", "Product Design", "DevOps", "Community", "Writing", "Marketing"];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    contributorType: "",
    experienceLevel: "",
    interests: [] as string[],
    skills: [] as string[]
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const handleToggle = (field: "interests" | "skills", value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value) 
        ? prev[field].filter(i => i !== value) 
        : [...prev[field], value]
    }));
  };

  const handleComplete = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await authFetch("/api/user/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save preferences");
      }
      const data = await res.json();
      
      updateUser({
        hasCompletedOnboarding: true,
        contributorType: formData.contributorType,
        interests: formData.interests,
        skills: formData.skills,
        ...(data.user || {})
      });
      navigate("/dashboard");
    } catch (err: any) {
      console.error("Onboarding error:", err);
      // Fallback: update local user state so user can proceed
      updateUser({
        hasCompletedOnboarding: true,
        contributorType: formData.contributorType,
        interests: formData.interests,
        skills: formData.skills
      });
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-cyan-500' : 'bg-slate-800'}`} />
            ))}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {step === 1 && "What describes you best?"}
            {step === 2 && "What are your skills & experience?"}
            {step === 3 && "What are you looking for?"}
          </h1>
          <p className="text-slate-400">This helps our AI scout the best opportunities for you.</p>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {ROLES.map(role => (
                <button
                  key={role}
                  onClick={() => setFormData({...formData, contributorType: role})}
                  className={`p-4 rounded-xl text-left border transition-all ${
                    formData.contributorType === role 
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setStep(2)}
              disabled={!formData.contributorType}
              className="w-full mt-8 rounded-xl bg-cyan-500 px-4 py-3 font-medium text-white disabled:opacity-50 hover:bg-cyan-400 transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Experience Level</label>
              <div className="flex gap-4">
                {LEVELS.map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => setFormData({...formData, experienceLevel: lvl})}
                    className={`flex-1 p-3 rounded-xl border transition-all ${
                      formData.experienceLevel === lvl 
                        ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Skills (Select multiple)</label>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map(skill => (
                  <button
                    key={skill}
                    onClick={() => handleToggle("skills", skill)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      formData.skills.includes(skill)
                        ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="flex-1 rounded-xl bg-slate-800 px-4 py-3 font-medium text-white hover:bg-slate-700 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={() => setStep(3)}
                disabled={!formData.experienceLevel || formData.skills.length === 0}
                className="flex-1 rounded-xl bg-cyan-500 px-4 py-3 font-medium text-white disabled:opacity-50 hover:bg-cyan-400 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Interests (Select multiple)</label>
              <div className="grid grid-cols-2 gap-3">
                {INTERESTS.map(interest => (
                  <button
                    key={interest}
                    onClick={() => handleToggle("interests", interest)}
                    className={`px-4 py-3 rounded-xl border transition-all text-left ${
                      formData.interests.includes(interest)
                        ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' 
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setStep(2)}
                className="flex-1 rounded-xl bg-slate-800 px-4 py-3 font-medium text-white hover:bg-slate-700 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handleComplete}
                disabled={loading || formData.interests.length === 0}
                className="flex-[2] rounded-xl bg-cyan-500 px-4 py-3 font-medium text-white disabled:opacity-50 hover:bg-cyan-400 transition-colors"
              >
                {loading ? "Saving..." : "Complete Setup"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
