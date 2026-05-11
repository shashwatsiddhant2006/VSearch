import React, { useState } from 'react';
import SkillTag from '../components/SkillTag';

const Onboarding = () => {
  const [role, setRole] = useState('');
  const [skills, setSkills] = useState(['React', 'Tailwind']);
  const [skillInput, setSkillInput] = useState('');

  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'AI/ML Engineer',
    'UI/UX Designer',
    'Product Manager'
  ];

  const suggestedSkills = ['Node.js', 'Python', 'C++', 'Next.js', 'Rust', 'TypeScript', 'Docker'];

  const addSkill = (skill) => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className="max-w-3xl mx-auto px-8 py-20 flex flex-col items-center">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter mb-4">Complete your Profile</h1>
        <p className="text-gray-400">Help us customize your experience on VSEARCH by sharing your expertise.</p>
      </div>

      <div className="glass-card w-full p-10 flex flex-col gap-10">
        {/* Primary Role */}
        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold uppercase tracking-widest text-primary">Primary Role</label>
          <div className="relative">
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-6 py-4 text-white appearance-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer"
            >
              <option value="" disabled>Select your role...</option>
              {roles.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              expand_more
            </span>
          </div>
        </div>

        {/* Skills Selection */}
        <div className="flex flex-col gap-4">
          <label className="text-sm font-bold uppercase tracking-widest text-primary">Skills & Expertise</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-gray-500">search</span>
            <input 
              type="text" 
              placeholder="Search or add skills..." 
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSkill(skillInput)}
              className="w-full bg-background border border-border rounded-xl pl-14 pr-6 py-4 text-white focus:ring-2 focus:ring-primary/50 transition-all"
            />
            {skillInput && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl p-2 z-20 shadow-glow">
                <button 
                  onClick={() => addSkill(skillInput)}
                  className="w-full text-left px-4 py-3 hover:bg-primary/10 rounded-lg text-sm transition-colors flex items-center justify-between"
                >
                  Add "{skillInput}"
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 mt-2">
            {skills.map(skill => (
              <SkillTag key={skill} name={skill} editable onRemove={removeSkill} />
            ))}
          </div>

          <div className="mt-4">
            <span className="text-xs text-gray-500 block mb-3">SUGGESTED FOR YOU</span>
            <div className="flex flex-wrap gap-2">
              {suggestedSkills.filter(s => !skills.includes(s)).map(s => (
                <button 
                  key={s} 
                  onClick={() => addSkill(s)}
                  className="px-3 py-1 bg-surface-tint/5 border border-border rounded-md text-xs text-gray-400 hover:text-white hover:border-primary/50 transition-all"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button className="btn-primary w-full py-4 mt-4 text-lg">
          Complete Setup
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
