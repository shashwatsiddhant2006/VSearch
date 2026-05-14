import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/* ── Step 1: Register ─────────────────────────────────────────────────────── */
const StepRegister = ({ onNext }) => {
  const [role, setRole] = useState('student');
  const [regNumber, setRegNumber] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="w-full lg:w-7/12 bg-surface p-8 md:p-12 lg:p-16 relative flex flex-col justify-center">
      <div className="max-w-2xl mx-auto w-full space-y-12">
        {/* Step Header */}
        <div className="space-y-2">
          <p className="font-body text-sm font-medium text-primary-fixed-dim tracking-wide uppercase">Step 1 of 2</p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">
            Choose your path. Build the future.
          </h2>
        </div>

        <form className="space-y-10" onSubmit={e => { e.preventDefault(); onNext(); }}>
          {/* Role Selection */}
          <fieldset>
            <legend className="text-sm font-medium text-on-surface-variant mb-4">Who are you?</legend>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: 'student', icon: 'school', label: 'Student' },
                { value: 'teacher', icon: 'local_library', label: 'Teacher' },
                { value: 'alumni', icon: 'workspace_premium', label: 'Alumni' },
              ].map(({ value, icon, label }) => (
                <label key={value} className="cursor-pointer relative">
                  <input
                    className="peer sr-only"
                    name="role" type="radio" value={value}
                    checked={role === value}
                    onChange={() => setRole(value)}
                  />
                  <div className={`flex flex-col items-center justify-center p-4 h-24 rounded-lg border transition-all
                    ${role === value
                      ? 'bg-surface-container-high border-primary/50'
                      : 'bg-surface-container-lowest border-transparent hover:bg-surface-container-low'}`}>
                    <span className={`material-symbols-outlined mb-2 text-2xl ${role === value ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}>
                      {icon}
                    </span>
                    <span className={`text-sm font-medium ${role === value ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                      {label}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Input Fields */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-on-surface-variant block" htmlFor="regNumber">
              College Registration Number
            </label>
            <input
              id="regNumber" type="text"
              placeholder="e.g., 21BCE0001"
              value={regNumber} onChange={e => setRegNumber(e.target.value)}
              className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary-fixed-dim text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors outline-none"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-on-surface-variant block" htmlFor="password">
              Password
            </label>
            <input
              id="password" type="password"
              placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary-fixed-dim text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors outline-none"
            />
          </div>

          {/* CTA */}
          <div className="pt-8 flex items-center justify-end">
            <button
              type="submit"
              className="bg-primary-container text-on-primary hover:bg-primary/90 transition-colors px-8 py-4 rounded-md font-display font-semibold tracking-wide flex items-center gap-2 relative overflow-hidden group"
            >
              <span className="relative z-10">Continue to Profile</span>
              <span className="material-symbols-outlined relative z-10 text-[20px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ── Step 2: Details ──────────────────────────────────────────────────────── */
const StepDetails = ({ onBack, onComplete }) => {
  const [bio, setBio] = useState('');
  const [primaryRole, setPrimaryRole] = useState('');
  const [skills, setSkills] = useState(['React', 'TypeScript']);
  const [skillInput, setSkillInput] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');

  const suggestedSkills = ['Node.js', 'Python', 'UI/UX', 'Solidity'];
  const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'AI/ML Engineer', 'UI/UX Designer', 'Product Manager'];

  const addSkill = (skill) => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setSkillInput('');
    }
  };
  const removeSkill = (skill) => setSkills(skills.filter(s => s !== skill));

  return (
    <div className="w-full lg:w-7/12 bg-surface p-8 md:p-12 lg:p-16 overflow-y-auto relative">
      <div className="max-w-2xl mx-auto space-y-12">
        {/* Step Header */}
        <div className="space-y-2">
          <p className="font-body text-sm font-medium text-primary-fixed-dim tracking-wide uppercase">Step 2 of 2</p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">
            Craft your professional identity.
          </h2>
        </div>

        <form className="space-y-10" onSubmit={e => { e.preventDefault(); onComplete(); }}>
          {/* Profile Picture */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-on-surface-variant block">Profile Picture</label>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-xl bg-surface-container-high border border-outline-variant/15 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant text-3xl">add_a_photo</span>
              </div>
              <div>
                <p className="text-on-surface text-sm font-medium">Upload a high-res image.</p>
                <p className="text-on-surface-variant text-xs mt-1">JPG, PNG up to 5MB.</p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-on-surface-variant" htmlFor="bio">Bio</label>
              <span className="text-xs text-on-surface-variant">{bio.length}/160</span>
            </div>
            <textarea
              id="bio" rows={4} maxLength={160}
              placeholder="What are you building? e.g., Full-stack developer passionate about zero-knowledge proofs and decentralized systems."
              value={bio} onChange={e => setBio(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant/20 focus:border-primary-fixed-dim text-on-surface p-4 rounded-lg focus:ring-0 transition-colors resize-none outline-none placeholder:text-on-surface-variant/50 text-sm"
            />
          </div>

          {/* Primary Role */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-on-surface-variant block">Primary Role</label>
            <div className="relative">
              <select
                value={primaryRole} onChange={e => setPrimaryRole(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/20 focus:border-primary-fixed-dim text-on-surface px-4 py-4 rounded-lg focus:ring-0 transition-colors appearance-none outline-none cursor-pointer"
              >
                <option value="" disabled>Select your primary discipline</option>
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
            </div>
          </div>

          {/* Core Skills */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-on-surface-variant block">Core Skills</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map(skill => (
                <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-sm text-primary-fixed-dim font-medium">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="text-primary-fixed-dim/70 hover:text-primary-fixed-dim transition-colors">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </span>
              ))}
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
              <input
                type="text" placeholder="Search to add skills..."
                value={skillInput} onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill(skillInput))}
                className="w-full bg-surface-container-lowest border border-outline-variant/20 focus:border-primary-fixed-dim text-on-surface pl-11 pr-4 py-3 rounded-lg focus:ring-0 transition-colors outline-none placeholder:text-on-surface-variant/50 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestedSkills.filter(s => !skills.includes(s)).map(s => (
                <button type="button" key={s} onClick={() => addSkill(s)}
                  className="px-3 py-1.5 bg-surface-container-high border border-outline-variant/20 rounded-full text-xs text-on-surface-variant hover:text-on-surface hover:border-primary-fixed-dim/40 transition-all">
                  + {s}
                </button>
              ))}
            </div>
          </div>

          {/* Web Presence */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-on-surface-variant block">Web Presence</label>
            {[
              { icon: 'link', placeholder: 'Portfolio URL', value: portfolio, onChange: setPortfolio },
              { icon: 'code', placeholder: 'GitHub URL', value: github, onChange: setGithub },
              { icon: 'work', placeholder: 'LinkedIn URL', value: linkedin, onChange: setLinkedin },
            ].map(({ icon, placeholder, value, onChange }) => (
              <div key={placeholder} className="flex items-center gap-3 bg-surface-container-lowest border border-outline-variant/20 rounded-lg px-4 py-3 focus-within:border-primary-fixed-dim/40 transition-colors">
                <span className="material-symbols-outlined text-on-surface-variant text-sm">{icon}</span>
                <input
                  type="text" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}
                  className="flex-1 bg-transparent text-on-surface text-sm outline-none placeholder:text-on-surface-variant/50"
                />
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="pt-8 flex items-center justify-between">
            <button
              type="button" onClick={onBack}
              className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors text-sm font-medium"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Back to Step 1
            </button>
            <button
              type="submit"
              className="bg-primary-container text-on-primary hover:bg-primary/90 transition-colors px-8 py-4 rounded-md font-display font-semibold tracking-wide flex items-center gap-2 relative overflow-hidden group"
            >
              <span className="relative z-10">Complete Mission</span>
              <span className="material-symbols-outlined relative z-10 text-[20px] group-hover:translate-x-1 transition-transform">rocket_launch</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ── Left Panel (shared across both steps) ────────────────────────────────── */
const LeftPanel = ({ step }) => (
  <div className="hidden lg:flex w-5/12 bg-surface-container-lowest p-12 flex-col items-start justify-center relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
    <div className="space-y-6 relative z-10">
      <h1 className="font-display text-5xl font-bold tracking-tight leading-tight">
        Connect.<br />
        Collaborate.<br />
        <span className="text-primary-fixed-dim">Create.</span>
      </h1>
      <p className="text-on-surface-variant text-lg leading-relaxed max-w-sm">
        Every great project starts here. Tell us who you are.
      </p>
    </div>
    {/* Progress bars */}
    <div className="absolute bottom-12 left-12 flex gap-3 z-10">
      <div className={`h-1 w-12 rounded-full transition-colors ${step >= 1 ? 'bg-primary-fixed-dim' : 'bg-surface-variant'}`} />
      <div className={`h-1 w-12 rounded-full transition-colors ${step >= 2 ? 'bg-primary-fixed-dim' : 'bg-surface-variant'}`} />
    </div>
  </div>
);

/* ── Main Onboarding Component ────────────────────────────────────────────── */
const Onboarding = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 h-[calc(100vh-4rem)] overflow-hidden">
      <LeftPanel step={step} />
      {step === 1
        ? <StepRegister onNext={() => setStep(2)} />
        : <StepDetails onBack={() => setStep(1)} onComplete={() => navigate('/projects')} />
      }
    </div>
  );
};

export default Onboarding;
