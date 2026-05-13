import React, { useState } from 'react';

const Onboarding = () => {
  const [step, setStep] = useState(1);

  return (
    <>
      {step === 1 && (
        <div className="flex flex-1 min-h-0">
{/* Left Pane: Branding & Value Prop */}
<div className="hidden lg:flex w-5/12 bg-surface-container-lowest p-12 flex-col items-start justify-center relative overflow-hidden">
{/* Background Ambient Element (Subtle Gradient) */}
<div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent pointer-events-none"></div>
{/* Centered Content Wrapper */}
<div className="space-y-6 relative z-10">
<div className="max-w-lg">
<h1 className="font-display text-5xl font-bold tracking-tight leading-tight mb-6">
            Connect.<br/>
            Collaborate.<br/>
<span className="text-primary-fixed-dim">Create.</span>
</h1>
<p className="text-on-surface-variant text-lg leading-relaxed">
            Every great project starts here. Tell us who you are.
        </p>
</div>
</div>
{/* Progress Indicator (pinned to bottom) */}
<div className="absolute bottom-12 left-12 flex gap-3 z-10">
<div className="h-1 w-12 bg-primary-fixed-dim rounded-full"></div>
<div className="h-1 w-12 bg-surface-variant rounded-full"></div>
</div>
</div>
{/* Right Pane: Form Area */}
<div className="w-full lg:w-7/12 bg-surface p-8 md:p-12 lg:p-16 relative flex flex-col justify-center">
<div className="max-w-2xl mx-auto w-full space-y-12">
{/* Step Header */}
<div className="space-y-2">
<p className="font-body text-sm font-medium text-primary tracking-wide uppercase">Step 1 of 2</p>
<h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">Choose your path. Build the future.</h2>
</div>
<form className="space-y-10">
{/* Role Selection (Cards) */}
<fieldset>
<legend className="font-label text-sm font-medium text-on-surface-variant mb-4">Who are you?</legend>
<div className="grid grid-cols-3 gap-4">
{/* Active Card (Student) */}
<label className="cursor-pointer relative">
<input checked="" className="peer sr-only" name="role" type="radio" value="student"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-low border border-outline-variant/15 peer-checked:bg-surface-container-high peer-checked:border-primary/50 transition-all">
<span className="material-symbols-outlined text-primary-fixed-dim mb-2 text-2xl">school</span>
<span className="text-sm font-medium text-on-surface">Student</span>
</div>
</label>
{/* Inactive Card (Teacher) */}
<label className="cursor-pointer relative">
<input className="peer sr-only" name="role" type="radio" value="teacher"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-lowest border border-transparent hover:bg-surface-container-low transition-all">
<span className="material-symbols-outlined text-on-surface-variant mb-2 text-2xl">local_library</span>
<span className="text-sm font-medium text-on-surface-variant">Teacher</span>
</div>
</label>
{/* Inactive Card (Alumni) */}
<label className="cursor-pointer relative">
<input className="peer sr-only" name="role" type="radio" value="alumni"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-lowest border border-transparent hover:bg-surface-container-low transition-all">
<span className="material-symbols-outlined text-on-surface-variant mb-2 text-2xl">workspace_premium</span>
<span className="text-sm font-medium text-on-surface-variant">Alumni</span>
</div>
</label>
</div>
</fieldset>
{/* Input Fields */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block" htmlFor="regNumber">College Registration Number</label>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors" id="regNumber" placeholder="e.g., 21BCE0001" type="text"/>
</div>
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block" htmlFor="password">Password</label>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors" id="password" placeholder="••••••••" type="password"/>
</div>
{/* Action Button */}
<div className="pt-8 flex items-center justify-between">
<div></div>
<a className="bg-primary-container text-on-primary hover:bg-primary-container/90 transition-colors px-8 py-4 rounded-md font-display font-semibold tracking-wide flex items-center gap-2 relative overflow-hidden group no-underline" onClick={(e) => { e.preventDefault(); setStep(2); }} href="#">
<span className="relative z-10">Continue to Profile</span>
<span className="material-symbols-outlined relative z-10 text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
<div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 z-0"></div>
</a>
</div>
</form>
</div>
</div>
</div>
      )}
      {step === 2 && (
        <div className="flex flex-1 min-h-0">
{/* Left Pane: Branding & Motivation */}
<div className="hidden lg:flex w-5/12 bg-surface-container-lowest p-12 flex-col items-start justify-center relative overflow-hidden">
{/* Background Subtle Gradient Element */}
<div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent pointer-events-none"></div>
{/* Value Proposition (centered) */}
<div className="space-y-6 relative z-10">
<h1 className="font-display text-5xl font-bold leading-[1.1] tracking-tight">
                    Connect.<br/>
                    Collaborate.<br/>
<span className="text-primary-fixed-dim">Create.</span>
</h1>
<p className="font-body text-on-surface-variant text-lg leading-relaxed max-w-md">
                    Every great project starts here. Tell us who you are.
                </p>
</div>
{/* Progress Indicator (pinned to bottom) */}
<div className="absolute bottom-12 left-12 flex gap-2 z-10">
<div className="h-1 w-12 bg-primary rounded-full"></div>
<div className="h-1 w-12 bg-primary rounded-full"></div>
</div>
</div>
{/* Right Pane: Form Content */}
<div className="w-full lg:w-7/12 bg-surface p-8 md:p-12 lg:p-16 overflow-y-auto relative">
<div className="max-w-2xl mx-auto space-y-12">
{/* Header */}
<div className="space-y-2">
<p className="font-body text-sm font-medium text-primary tracking-wide uppercase">Step 2 of 2</p>
<h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">
                        Craft your professional identity.
                    </h2>
</div>
{/* Form */}
<form className="space-y-10">
{/* Profile Picture */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block">Profile Picture</label>
<div className="flex items-center gap-6">
<button className="w-24 h-24 rounded-2xl bg-surface-container-high flex items-center justify-center border border-white/5 hover:bg-surface-container-highest transition-colors group cursor-pointer relative overflow-hidden" type="button">
<span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-primary transition-colors">add_a_photo</span>
</button>
<div className="text-sm text-on-surface-variant space-y-1">
<p>Upload a high-res image.</p>
<p className="text-xs text-outline">JPG, PNG up to 5MB.</p>
</div>
</div>
</div>
{/* Bio */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block flex justify-between">
<span>Bio</span>
<span className="text-outline text-xs">0/160</span>
</label>
<div className="relative">
<textarea className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 resize-none transition-colors" placeholder="What are you building? e.g., Full-stack developer passionate about zero-knowledge proofs and decentralized systems." rows="3"></textarea>
<div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary scale-x-0 transition-transform origin-left focus-within:scale-x-100"></div>
</div>
</div>
{/* Primary Role */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block">Primary Role</label>
<div className="relative">
<select className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 appearance-none transition-colors">
<option className="text-outline" disabled="" selected="" value="">Select your primary discipline</option>
<option value="dev">Software Engineer</option>
<option value="design">Product Designer</option>
<option value="pm">Product Manager</option>
<option value="marketing">Growth &amp; Marketing</option>
</select>
<span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
{/* Skills UI */}
<div className="space-y-4">
<label className="font-label text-sm font-medium text-on-surface-variant block">Core Skills</label>
{/* Selected Skills */}
<div className="flex flex-wrap gap-2">
<div className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded-md text-sm font-medium border border-white/5">
                                React
                                <button className="ml-1 hover:text-white transition-colors" type="button"><span className="material-symbols-outlined text-[16px]">close</span></button>
</div>
<div className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded-md text-sm font-medium border border-white/5">
                                TypeScript
                                <button className="ml-1 hover:text-white transition-colors" type="button"><span className="material-symbols-outlined text-[16px]">close</span></button>
</div>
</div>
{/* Skill Search Input */}
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface py-4 pl-12 pr-4 rounded-t-sm focus:ring-0 transition-colors" placeholder="Search to add skills..." type="text"/>
</div>
{/* Suggested Tags */}
<div className="flex flex-wrap gap-2 pt-1">
<button className="px-3 py-1.5 bg-surface-variant text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-md text-xs border border-white/5 flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">add</span> Node.js
                            </button>
<button className="px-3 py-1.5 bg-surface-variant text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-md text-xs border border-white/5 flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">add</span> Python
                            </button>
<button className="px-3 py-1.5 bg-surface-variant text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-md text-xs border border-white/5 flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">add</span> UI/UX
                            </button>
<button className="px-3 py-1.5 bg-surface-variant text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-md text-xs border border-white/5 flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[14px]">add</span> Solidity
                            </button>
</div>
</div>
{/* Social Links */}
<div className="space-y-4 pt-4 border-t border-white/5">
<label className="font-label text-sm font-medium text-on-surface-variant block">Web Presence</label>
<div className="space-y-3">
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">link</span>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface py-3 pl-12 pr-4 rounded-t-sm focus:ring-0 transition-colors" placeholder="Portfolio URL" type="url"/>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">code</span>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface py-3 pl-12 pr-4 rounded-t-sm focus:ring-0 transition-colors" placeholder="GitHub URL" type="url"/>
</div>
<div className="relative">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">work</span>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface py-3 pl-12 pr-4 rounded-t-sm focus:ring-0 transition-colors" placeholder="LinkedIn URL" type="url"/>
</div>
</div>
</div>
{/* Action Area */}
<div className="pt-8 flex items-center justify-between">
<a className="text-on-surface-variant hover:text-white font-medium text-sm transition-colors flex items-center gap-2 no-underline" onClick={(e) => { e.preventDefault(); setStep(1); }} href="#">
<span className="material-symbols-outlined text-[18px]">arrow_back</span>
                            Back to Step 1
                        </a>
<a className="bg-primary-container text-on-primary hover:bg-primary-container/90 transition-colors px-8 py-4 rounded-md font-display font-semibold tracking-wide flex items-center gap-2 relative overflow-hidden group no-underline" href="/projects">
<span className="relative z-10">Complete Mission</span>
<span className="material-symbols-outlined relative z-10 text-[20px] group-hover:translate-x-1 transition-transform">rocket_launch</span>
<div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 z-0"></div>
</a>
</div>
</form>
</div>
</div>
</div>
      )}
    </>
  );
};

export default Onboarding;
