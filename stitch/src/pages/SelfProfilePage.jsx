import React from 'react';

export default function SelfProfilePage() {
    return (
        <div className="html-converted-page bg-[#0a0a0a] min-h-screen text-white">
            {/* Converted from self_profile.html */}
            {/*  TopNavBar  */}
<nav className="bg-surface dark:bg-surface border-b border-outline-variant/20 shadow-sm w-full top-0 z-50 sticky">
<div className="flex justify-between items-center h-16 px-margin-desktop w-full max-w-7xl mx-auto">
<div className="flex items-center gap-gutter">
<div className="text-headline-md font-headline-md text-on-surface dark:text-on-surface">Stitch</div>
<div className="hidden md:flex space-x-lg font-body-md text-body-md h-full items-center">
<a className="text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer active:scale-95 transition-transform hover:bg-surface-container dark:hover:bg-surface-container rounded-lg px-2 py-1" href="#">Feed</a>
<a className="text-primary dark:text-primary font-bold border-b-2 border-primary-container pb-1 h-16 flex items-center cursor-pointer active:scale-95 transition-transform" href="#">Projects</a>
<a className="text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer active:scale-95 transition-transform hover:bg-surface-container dark:hover:bg-surface-container rounded-lg px-2 py-1" href="#">Community</a>
<a className="text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer active:scale-95 transition-transform hover:bg-surface-container dark:hover:bg-surface-container rounded-lg px-2 py-1" href="#">About</a>
</div>
</div>
<div className="flex items-center gap-4">
<button className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">notifications</span></button>
<button className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">settings</span></button>
<img alt="User profile avatar" className="h-8 w-8 rounded-full border border-outline-variant/20" data-alt="A close-up portrait of a professional woman with dark hair. The lighting is soft and natural, emphasizing a professional and confident demeanor. The background is slightly blurred to keep the focus on the subject. The overall aesthetic is modern and clean, fitting for a professional networking or developer profile avatar." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxuOw2PnOCNoFKe1ITHjEKN4CCtiFW79VPkp5Ffg-GB_tX4LvnODUnDbbVkU4YTwMJeW1FeVBZWetKXIXSr8CcR4di6VIX8yhPk170njqjky8r0iRUEh1EPykPWtPJ9o2SKwuY--Ol0EfQLqAy5A34Xxu_u9HGPYHWTeAaZ1vlH6I0K9Fvb5_8xuuelEqon8JhDRVZJ142esb31zfvNSb9fiGeo0AKwYIi49bXsdVYg-cZi9K_So-MEKor-sxVymepAynOLDUh6OV0"/>
</div>
</div>
</nav>
{/*  Main Content  */}
<main className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl space-y-xl">
{/*  Profile Header  */}
<section className="bg-surface-container rounded-xl border border-outline-variant/20 p-gutter flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter shadow-[0_0_15px_rgba(181,196,255,0.05)]">
<div className="flex flex-col md:flex-row items-start md:items-center gap-gutter">
<img alt="Anushka Srivastava" className="w-24 h-24 rounded-full border border-outline-variant/20" data-alt="A close-up portrait of a professional woman with dark hair. The lighting is soft and natural, emphasizing a professional and confident demeanor. The background is slightly blurred to keep the focus on the subject. The overall aesthetic is modern and clean, fitting for a professional networking or developer profile avatar." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDKNhIsM4NIO9n9-5H3453o9T4h-esghhAWDRWla59Tv2KBmVLg-kPa_6iIy7TQJ7vbhF55Ab9F1X4aAf5oEVwojkAD3-r5kZpQlENU7n1VUre7VoQ9kgW8g-Nu5ZrP4qyQgwnslSsNhYoY1EejVnjMk-mzNnF17TSADSTYB9C4_8uPzV_0DWNC3TK7_amqDj6m2eebIa4tpGxQRZ6gUhqpNiuv3xSLRxZ8CUv-pZfbfrqozvmfYJPbC3LZvfbssgP5Yo7cyGAsRlp"/>
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface">Anushka Srivastava</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-sm">First-year B.Tech CSE student building AI-powered web applications.</p>
<div className="flex gap-sm mt-md">
<button className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant/20 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"><span className="material-symbols-outlined text-sm">code</span></button>
<button className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant/20 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"><span className="material-symbols-outlined text-sm">link</span></button>
<button className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant/20 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"><span className="material-symbols-outlined text-sm">terminal</span></button>
</div>
</div>
</div>
<button className="bg-primary-container text-on-primary rounded-lg px-lg py-md font-label-md text-label-md hover:shadow-[0_0_15px_rgba(181,196,255,0.15)] transition-all">Edit Profile</button>
</section>
{/*  Analytics Dashboard  */}
<section>
<h2 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">USER SELF VIEW (PRIVATE)</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
<div className="bg-surface-container rounded-lg border border-outline-variant/20 p-md flex flex-col justify-between h-32">
<span className="font-body-sm text-body-sm text-on-surface-variant">Profile Views</span>
<div className="flex items-end justify-between">
<span className="font-headline-md text-headline-md text-on-surface">1,204</span>
<span className="font-body-sm text-body-sm text-primary">+12%</span>
</div>
</div>
<div className="bg-surface-container rounded-lg border border-outline-variant/20 p-md flex flex-col justify-between h-32">
<span className="font-body-sm text-body-sm text-on-surface-variant">Search Appearances</span>
<div className="flex items-end justify-between">
<span className="font-headline-md text-headline-md text-on-surface">342</span>
<span className="font-body-sm text-body-sm text-primary">+5%</span>
</div>
</div>
<div className="bg-surface-container rounded-lg border border-outline-variant/20 p-md h-32 flex items-center justify-center relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent"></div>
<svg className="w-full h-16 drop-shadow-[0_0_8px_rgba(181,196,255,0.3)]" preserveaspectratio="none" viewBox="0 0 100 40">
<path d="M0 30 Q 20 10, 40 20 T 80 10 L 100 5" fill="none" stroke="#b5c4ff" strokeWidth="2"></path>
</svg>
</div>
</div>
</section>
{/*  Main Layout (60/40)  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/*  Left Column: Projects  */}
<div className="lg:col-span-7 space-y-md">
<div className="flex gap-lg border-b border-outline-variant/20 pb-xs">
<button className="font-label-md text-label-md text-primary border-b-2 border-primary-container pb-sm">Live</button>
<button className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface pb-sm">Ongoing</button>
<button className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface pb-sm">Drafts</button>
</div>
<div className="space-y-md">
{/*  Project Card 1  */}
<div className="bg-surface-container rounded-xl border border-outline-variant/20 p-gutter hover:bg-surface-bright transition-colors cursor-pointer">
<div className="flex justify-between items-start mb-sm">
<h3 className="font-headline-md text-headline-md text-on-surface">Karuna</h3>
<span className="material-symbols-outlined text-on-surface-variant">open_in_new</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mb-md">Full-stack disaster relief coordination platform.</p>
<div className="flex gap-sm">
<span className="bg-primary/10 text-primary border border-primary/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px]">React</span>
<span className="bg-primary/10 text-primary border border-primary/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px]">Node.js</span>
</div>
</div>
{/*  Project Card 2  */}
<div className="bg-surface-container rounded-xl border border-outline-variant/20 p-gutter hover:bg-surface-bright transition-colors cursor-pointer">
<div className="flex justify-between items-start mb-sm">
<h3 className="font-headline-md text-headline-md text-on-surface">VSearch</h3>
<span className="material-symbols-outlined text-on-surface-variant">lock</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mb-md">Academic social platform for student-faculty collaboration.</p>
<div className="flex gap-sm">
<span className="bg-primary/10 text-primary border border-primary/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px]">Next.js</span>
<span className="bg-primary/10 text-primary border border-primary/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px]">Tailwind</span>
</div>
</div>
</div>
</div>
{/*  Right Column: Skills & Contributions  */}
<div className="lg:col-span-5 space-y-xl">
{/*  Skills  */}
<div className="bg-surface-container rounded-xl border border-outline-variant/20 p-gutter">
<h2 className="font-label-md text-label-md text-on-surface-variant flex items-center gap-sm mb-md">
                        SKILLS
                        <span className="material-symbols-outlined text-primary drop-shadow-[0_0_8px_rgba(181,196,255,0.5)] text-[18px]">edit</span>
</h2>
<div className="flex flex-wrap gap-sm">
<span className="bg-surface-variant text-on-surface border border-outline-variant/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px] flex items-center gap-xs">React <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span></span>
<span className="bg-surface-variant text-on-surface border border-outline-variant/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px] flex items-center gap-xs">Node.js <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span></span>
<span className="bg-surface-variant text-on-surface border border-outline-variant/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px] flex items-center gap-xs">C++ <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span></span>
<span className="bg-surface-variant text-on-surface border border-outline-variant/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px] flex items-center gap-xs">Python <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span></span>
<span className="bg-surface-variant text-on-surface border border-outline-variant/20 rounded-full px-sm py-xs font-label-md text-label-md text-[12px] flex items-center gap-xs">Gemini API <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span></span>
<button className="bg-transparent text-primary border border-dashed border-primary-container rounded-full px-sm py-xs font-label-md text-label-md text-[12px] hover:bg-primary/5 transition-colors">+ Add Skill</button>
</div>
</div>
{/*  Contributions Heatmap  */}
<div className="bg-surface-container rounded-xl border border-outline-variant/20 p-gutter">
<h2 className="font-label-md text-label-md text-on-surface-variant mb-md">CONTRIBUTIONS</h2>
<div className="grid grid-cols-12 gap-1">
{/*  Simulated Heatmap Row 1  */}
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/20 rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/40 rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/80 rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/60 rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/20 rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
{/*  Simulated Heatmap Row 2  */}
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/60 rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/80 rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/40 rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-primary-container/20 rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
<div className="w-3 h-3 bg-surface-variant rounded-sm"></div>
</div>
<div className="flex justify-between items-center mt-sm text-[10px] text-on-surface-variant font-code-md">
<span>Less</span>
<div className="flex gap-1">
<div className="w-2 h-2 bg-surface-variant rounded-sm"></div>
<div className="w-2 h-2 bg-primary-container/40 rounded-sm"></div>
<div className="w-2 h-2 bg-primary-container/80 rounded-sm"></div>
<div className="w-2 h-2 bg-primary-container rounded-sm"></div>
</div>
<span>More</span>
</div>
</div>
</div>
</div>
</main>
{/*  Footer  */}
<footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant/10 mt-auto">
<div className="flex flex-col md:flex-row justify-between items-center py-lg px-margin-desktop w-full max-w-7xl mx-auto font-body-sm text-body-sm">
<div className="font-headline-md text-on-surface mb-sm md:mb-0">Stitch</div>
<div className="flex flex-wrap gap-md text-on-surface-variant justify-center">
<a className="hover:text-primary transition-colors duration-200 underline-offset-4 hover:underline" href="#">Documentation</a>
<a className="hover:text-primary transition-colors duration-200 underline-offset-4 hover:underline" href="#">API Reference</a>
<a className="hover:text-primary transition-colors duration-200 underline-offset-4 hover:underline" href="#">System Architecture</a>
</div>
<div className="text-on-surface-variant mt-sm md:mt-0">© 2024 Stitch Platform</div>
</div>
</footer>
        </div>
    );
}
