import React from 'react';

export default function RegisterPage() {
    return (
        <div className="html-converted-page bg-[#0a0a0a] min-h-screen text-white">
            {/* Converted from register.html */}
            {/*  TopNavBar  */}
<nav className="bg-black font-body text-sm sticky top-0 z-50 border-b border-outline-variant/10 flex justify-between items-center h-16 w-full px-16 shrink-0">
<div className="flex items-center gap-10">
<a className="font-black italic text-2xl text-white tracking-tighter" href="#">VSEARCH</a>
<div className="hidden md:flex gap-6 items-center h-full">
<a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">Feed</a>
<div className="relative flex items-center h-full">
<a className="text-white py-5" href="#">Projects</a>
<div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-container"></div>
</div>
<a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">Community</a>
<a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">About</a>
</div>
</div>
<div className="flex items-center gap-4">
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-lg">search</span>
<input className="bg-surface-container border-none rounded-full py-1.5 pl-10 pr-4 w-64 text-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary-container transition-all" placeholder="Search Projects..." type="text"/>
</div>
<button className="text-on-surface-variant hover:text-white transition-colors p-1">
<span className="material-symbols-outlined">notifications</span>
</button>
<button className="text-on-surface-variant hover:text-white transition-colors p-1">
<span className="material-symbols-outlined">settings</span>
</button>
<div className="relative w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 ml-1">
<img alt="User avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dBHgn-jAqu_fQmJTn21O-osJGIulpFI--2rJfRB3i_1GRji_oAMBA49nU7lnjwhr7JOJZoXF-pQSWpUd4lmRvRQL05G88WC4fRY_OchLQNe3KFoENKYtBSmoxvCIcBsAE7NVf5UsVmrIg4BWxeTd3X_DAHjs87bNiAJg8F_Uk8s1fsJzvto8snWYAd7aII0nDjtJI4vu37-MiXFuHvwSiQn14IVRk0cC4t8ArIjdtJejrakNp4LJ1loqbrH5xBpJEEnFw_phA0R9"/>
</div>
</div>
</nav>
{/*  Main Content  */}
<div className="flex flex-1 min-h-0">
{/*  Left Pane: Branding & Value Prop  */}
<div className="hidden lg:flex w-5/12 bg-surface-container-lowest p-12 flex-col items-start justify-center relative overflow-hidden">
{/*  Background Ambient Element (Subtle Gradient)  */}
<div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent pointer-events-none"></div>
{/*  Centered Content Wrapper  */}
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
{/*  Progress Indicator (pinned to bottom)  */}
<div className="absolute bottom-12 left-12 flex gap-3 z-10">
<div className="h-1 w-12 bg-primary-fixed-dim rounded-full"></div>
<div className="h-1 w-12 bg-surface-variant rounded-full"></div>
</div>
</div>
{/*  Right Pane: Form Area  */}
<div className="w-full lg:w-7/12 bg-surface p-8 md:p-12 lg:p-16 relative flex flex-col justify-center">
<div className="max-w-2xl mx-auto w-full space-y-12">
{/*  Step Header  */}
<div className="space-y-2">
<p className="font-body text-sm font-medium text-primary tracking-wide uppercase">Step 1 of 2</p>
<h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">Choose your path. Build the future.</h2>
</div>
<form className="space-y-10">
{/*  Role Selection (Cards)  */}
<fieldset>
<legend className="font-label text-sm font-medium text-on-surface-variant mb-4">Who are you?</legend>
<div className="grid grid-cols-3 gap-4">
{/*  Active Card (Student)  */}
<label className="cursor-pointer relative">
<input checked="" className="peer sr-only" name="role" type="radio" value="student"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-low border border-outline-variant/15 peer-checked:bg-surface-container-high peer-checked:border-primary/50 transition-all">
<span className="material-symbols-outlined text-primary-fixed-dim mb-2 text-2xl">school</span>
<span className="text-sm font-medium text-on-surface">Student</span>
</div>
</label>
{/*  Inactive Card (Teacher)  */}
<label className="cursor-pointer relative">
<input className="peer sr-only" name="role" type="radio" value="teacher"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-lowest border border-transparent hover:bg-surface-container-low transition-all">
<span className="material-symbols-outlined text-on-surface-variant mb-2 text-2xl">local_library</span>
<span className="text-sm font-medium text-on-surface-variant">Teacher</span>
</div>
</label>
{/*  Inactive Card (Alumni)  */}
<label className="cursor-pointer relative">
<input className="peer sr-only" name="role" type="radio" value="alumni"/>
<div className="flex flex-col items-center justify-center p-4 h-24 rounded-lg bg-surface-container-lowest border border-transparent hover:bg-surface-container-low transition-all">
<span className="material-symbols-outlined text-on-surface-variant mb-2 text-2xl">workspace_premium</span>
<span className="text-sm font-medium text-on-surface-variant">Alumni</span>
</div>
</label>
</div>
</fieldset>
{/*  Input Fields  */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block" htmlFor="regNumber">College Registration Number</label>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors" id="regNumber" placeholder="e.g., 21BCE0001" type="text"/>
</div>
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant block" htmlFor="password">Password</label>
<input className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary text-on-surface p-4 rounded-t-sm focus:ring-0 transition-colors" id="password" placeholder="••••••••" type="password"/>
</div>
{/*  Action Button  */}
<div className="pt-8 flex items-center justify-between">
<div></div>
<a href="details.html" className="bg-primary-container text-on-primary hover:bg-primary-container/90 transition-colors px-8 py-4 rounded-md font-display font-semibold tracking-wide flex items-center gap-2 relative overflow-hidden group no-underline">
<span className="relative z-10">Continue to Profile</span>
<span className="material-symbols-outlined relative z-10 text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
<div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 z-0"></div>
</a>
</div>
</form>
</div>
</div>
</div>
        </div>
    );
}
