import React from 'react';

export default function HomepagePage() {
    return (
        <div className="html-converted-page bg-[#0a0a0a] min-h-screen text-white">
            {/* Converted from homepage.html */}
            {/*  TopNavBar  */}
<nav className="bg-black font-body text-sm sticky top-0 z-50 border-b border-outline-variant/10 flex justify-between items-center h-16 w-full px-16">
<div className="flex items-center gap-10">
<a className="font-black italic text-2xl text-white tracking-tighter" href="homepage.html">VSEARCH</a>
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
<a href="self_profile.html" className="relative w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 ml-1 block">
<img alt="User avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dBHgn-jAqu_fQmJTn21O-osJGIulpFI--2rJfRB3i_1GRji_oAMBA49nU7lnjwhr7JOJZoXF-pQSWpUd4lmRvRQL05G88WC4fRY_OchLQNe3KFoENKYtBSmoxvCIcBsAE7NVf5UsVmrIg4BWxeTd3X_DAHjs87bNiAJg8F_Uk8s1fsJzvto8snWYAd7aII0nDjtJI4vu37-MiXFuHvwSiQn14IVRk0cC4t8ArIjdtJejrakNp4LJ1loqbrH5xBpJEEnFw_phA0R9"/>
</a>
</div>
</nav>
<div className="flex-1 max-w-[1440px] w-full mx-auto flex gap-6 px-8 relative overflow-hidden py-4">
{/*  Left Sidebar: Missions & Controls  */}
{/*  Left Sidebar: Missions & Controls  */}
<aside id="left-sidebar" className="hidden lg:flex flex-col h-full w-64 pt-4 bg-[#0E0E13] border-r border-white/5 overflow-hidden relative">
  {/*  Top Section (Static)  */}
  <div className="px-4 space-y-6">
    <div className="space-y-3">
      <a href="discover.html" className="w-full py-3 px-4 bg-primary-container text-white rounded-lg font-headline font-bold text-sm tracking-wide transition-all hover:brightness-110 active:scale-95 block text-center no-underline">
          Discover Projects</a>
      <button className="w-full py-3 px-4 border border-outline-variant/30 text-primary rounded-lg font-headline font-bold text-sm tracking-wide transition-all hover:bg-white/5 active:scale-95">
          Initiate Project&nbsp;</button>
    </div>
    <div className="space-y-4">
      <div className="space-y-3 mt-4">
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-4">Active Projects</span>
        <div className="space-y-1 px-2">
          <div className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
            <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Orbit UI Launch</span>
          </div>
          <div className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
            <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Rust Engine Optimizations</span>
          </div>
          <div className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
            <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Brand Refresh 2024</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  Dynamic Section Wrapper  */}
  <div className="flex flex-col flex-1 mt-6 overflow-hidden relative">
    
    {/*  Filters & Pings (Default View)  */}
    <div id="default-view" className="flex flex-col flex-1 px-4 transition-all duration-300 ease-in-out">
      <div className="space-y-3" id="filters-section">
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-4">Filters</span>
        <div className="flex flex-wrap gap-2 px-2">
          <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">Web3</span>
          <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">AI</span>
          <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">Ethics</span>
          <button className="text-primary text-[11px] px-3 py-1 font-bold">+ More Filters</button>
        </div>
      </div>
      <div className="mt-auto border-t border-white/5 pt-4 pb-4" id="pings-section">
        <button id="pings-btn" className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 bg-surface-container-low rounded-lg hover:text-white transition-colors">
          <span className="material-symbols-outlined" data-icon="chat_bubble">chat_bubble</span>
          <span className="text-xs uppercase tracking-widest font-bold">Pings</span>
        </button>
      </div>
    </div>

    {/*  Mini Chat Wrapper  */}
    <div id="mini-chat-wrapper" className="absolute inset-0 bg-[#0E0E13] border-t border-white/5 transition-all duration-300 ease-in-out transform translate-y-full opacity-0 pointer-events-none z-10 overflow-hidden flex">
      
      {/*  Tier 1: Inbox List View  */}
      <div id="chat-inbox-view" className="w-full h-full flex flex-col flex-shrink-0 bg-[#0E0E13]">
        {/*  Inbox Header  */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#131318]">
          <span className="text-xs font-bold text-white uppercase tracking-widest">Pings</span>
          <div className="flex items-center gap-2">
            <button className="expand-mega-modal-btn material-symbols-outlined text-slate-400 hover:text-white text-[18px] transition-colors">open_in_new</button>
            <button id="close-inbox-btn" className="material-symbols-outlined text-slate-400 hover:text-white text-[18px] transition-colors">close</button>
          </div>
        </div>
        {/*  Inbox Feed  */}
        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col">
          {/*  Unread Contact 1  */}
          <button className="contact-row flex items-center gap-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors text-left" data-contact="Elena Vance">
            <img className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rTm_XzN-7zLBytk6YywTJhC1bbkGIM-YMFKxr_aNYW4ezCbstty9H5vcU45fONagfDiMjh3Lsc9cDpnE_qcVLHaq57Zkm1IPx62diiy3sTG9Fnjkr6RiZBut0CyuSB164ydjdw4aUcbZG_YmX-hVL32V1ajJ1vHhmonAv59b791zDczYORB4QmZ92Rri2o_-EZ09q-IJlphiICRuOeHtHQTzzZSnQGF-QqSZTk8imSy3jpmImtoyEZBuT_2xArXHwsPEbp8Mpw" />
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1946b0]"></div>
                  <h4 className="text-xs font-bold text-white truncate">Elena Vance</h4>
                </div>
              </div>
              <p className="text-[11px] font-bold text-white truncate mt-1">Reviewing the consensus...</p>
            </div>
          </button>
          {/*  Unread Contact 2  */}
          <button className="contact-row flex items-center gap-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors text-left" data-contact="Alex Chen">
            <div className="w-8 h-8 rounded-full bg-[#1946b0] flex items-center justify-center text-white text-xs font-bold">AC</div>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1946b0]"></div>
                <h4 className="text-xs font-bold text-white truncate">Alex Chen</h4>
              </div>
              <p className="text-[11px] font-bold text-white truncate mt-1">Deploying the new smart contracts...</p>
            </div>
          </button>
          {/*  Seen Contact 1  */}
          <button className="contact-row flex items-center gap-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors text-left" data-contact="Sarah Jenkins">
            <div className="w-8 h-8 rounded-full bg-[#1b1b20] flex items-center justify-center text-slate-400 text-xs font-bold">SJ</div>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-medium text-slate-400 truncate pl-3.5">Sarah Jenkins</h4>
              </div>
              <p className="text-[11px] text-slate-500 truncate mt-1 pl-3.5">Got it, thanks.</p>
            </div>
          </button>
        </div>
      </div>

      {/*  Tier 2: Chat Thread View  */}
      <div id="chat-thread-view" className="absolute inset-0 w-full h-full flex flex-col bg-[#0E0E13] transition-transform duration-300 ease-in-out transform translate-x-full z-20">
        {/*  Thread Header  */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#131318]">
          <button id="back-to-inbox-btn" className="material-symbols-outlined text-slate-400 hover:text-white text-[18px] transition-colors">arrow_back</button>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span id="chat-contact-name" className="text-xs font-bold text-white tracking-widest truncate max-w-[120px]">Contact</span>
          </div>
          <button className="expand-mega-modal-btn material-symbols-outlined text-slate-400 hover:text-white text-[18px] transition-colors">open_in_new</button>
        </div>
        {/*  Feed  */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar flex flex-col">
          <div className="bg-[#1b1b20] text-white text-[11px] p-3 rounded-xl rounded-tl-sm self-start max-w-[85%] border border-white/5 leading-relaxed">
            Deploying the new smart contracts on testnet today. Need a final review on the auth flow.
          </div>
          <div className="bg-[#1946b0] text-white text-[11px] p-3 rounded-xl rounded-tr-sm self-end max-w-[85%] leading-relaxed shadow-lg shadow-blue-900/20">
            I'll check the auth state definitions now. Give me 10 mins.
          </div>
          <div className="bg-[#1b1b20] text-white text-[11px] p-3 rounded-xl rounded-tl-sm self-start max-w-[85%] border border-white/5 leading-relaxed">
            Perfect, standing by.
          </div>
        </div>
        {/*  Input  */}
        <div className="p-3 bg-[#131318] border-t border-white/5 flex items-center gap-3">
          <input type="text" placeholder="Type a message..." className="bg-transparent border-none text-[11px] text-white flex-1 focus:ring-0 placeholder:text-slate-500 p-0" />
          <button className="material-symbols-outlined text-[#B5C4FF] text-[18px] hover:scale-110 transition-transform">send</button>
        </div>
      </div>
    </div>
  </div>
</aside>


{/*  Main Content: Feed  */}
<main className="flex-1 py-4 space-y-12 h-full overflow-y-auto">
{/*  Create Post (Brief)  */}
<div className="glass-card rounded-xl p-6 border border-outline-variant/10">
<div className="flex gap-4">
<img className="w-12 h-12 rounded-full object-cover" data-alt="professional male portrait with soft studio lighting and neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDh0Lj7HrfJtHJXEiE82UNKci_rW4-UgtaCZ6MR5X3CgWwgI4ERFAsp08a6qJ-Pyz0Ds-gGHWOmqbkF8dhmzNRdKwWhu1XXigA7vqrQjDtOpYNqkn_H629S-qINGRFN1XiQ-dFpXHe0JZoe0V0LW4mi5MYT6xhRsDEWrADL1aBuarCwacGTLfY4G6vQbzpoToxcvdBA-jOdlBd2515fNZCaKZrBU0y-tWYUyUuSg22l-VTb7S3eRwUpFm7DEaG5TuPFLafrPrAX1Q"/>
<div className="flex-1 bg-surface-container-lowest rounded-lg px-4 py-3 text-slate-500 text-sm flex items-center cursor-pointer hover:bg-surface-variant/30 transition-colors">
            Share a breakthrough or project...
          </div>
</div>
</div>
{/*  Feed Section  */}
<div className="space-y-12">
{/*  Project Post  */}
<article className="glass-card rounded-xl overflow-hidden border border-outline-variant/10 transition-transform duration-300 hover:scale-[1.01]">
<div className="p-6 space-y-4">
<div className="flex justify-between items-start">
<div className="flex gap-3">
<div className="w-10 h-10 bg-primary-container rounded flex items-center justify-center">
<span className="material-symbols-outlined text-white" data-icon="deployed_code">deployed_code</span>
</div>
<div>
<h3 className="font-headline font-bold text-lg leading-none tracking-tight">NeuralLink Protocol</h3>
<p className="text-xs text-slate-500 mt-1">Strategic Mission • 2h ago</p>
</div>
</div>
<button className="material-symbols-outlined text-slate-400">more_horiz</button>
</div>
<p className="text-on-surface-variant text-sm leading-relaxed">
              We're officially opening the alpha phase for the NeuralLink bridge. A decentralized infrastructure for cross-chain identity verification using zero-knowledge proofs. Seeking contributors for the consensus layer.
            </p>
<div className="aspect-video w-full rounded-lg overflow-hidden bg-surface-container-lowest">
<img className="w-full h-full object-cover" data-alt="abstract digital visualization of blockchain network with glowing blue nodes and interconnected lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkNvWPQA2Rfu5imhFlOM9BmOHsyW50avrn0cBuHKyLSMI3WD5k174mBzVQzy6coZ_DYXrfqUT0inF2wibXjjhJ1mVqKvrSy5SZiCYpiJMF--1bbA8NfiJnoRFfSTa_LlJ82tfZqmSHBe0-iI18gWQhXfJivxJtUiyufRfNKEGEWd8mTvDHk17eciHIVsNgOv8UG_pUiODDyRn_pK8hTq4TThlKPR_AypmDJBd4hcnX20ARf_UT7PBA2W7cMsqUjFLBY_Y81x0Fqsc"/>
</div>
<div className="flex items-center justify-between pt-2">
<div className="flex gap-6">
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="thumb_up">thumb_up</span>
<span className="text-xs font-bold uppercase tracking-tighter">142</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="chat_bubble">chat_bubble</span>
<span className="text-xs font-bold uppercase tracking-tighter">24</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="share">share</span>
</button>
</div>
<a href="project_desc.html" className="px-6 py-2 bg-primary text-on-primary font-headline font-bold text-xs tracking-widest uppercase rounded-lg hover:brightness-110 active:scale-95 transition-all no-underline inline-block">
                Explore
              </a>
</div>
</div>
</article>
{/*  General Post  */}
<article className="glass-card rounded-xl overflow-hidden border border-outline-variant/10 transition-transform duration-300 hover:scale-[1.01]">
<div className="p-6 space-y-4">
<div className="flex justify-between items-start">
<div className="flex gap-3">
<img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a professional woman with a warm smile in an office setting with natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rTm_XzN-7zLBytk6YywTJhC1bbkGIM-YMFKxr_aNYW4ezCbstty9H5vcU45fONagfDiMjh3Lsc9cDpnE_qcVLHaq57Zkm1IPx62diiy3sTG9Fnjkr6RiZBut0CyuSB164ydjdw4aUcbZG_YmX-hVL32V1ajJ1vHhmonAv59b791zDczYORB4QmZ92Rri2o_-EZ09q-IJlphiICRuOeHtHQTzzZSnQGF-QqSZTk8imSy3jpmImtoyEZBuT_2xArXHwsPEbp8Mpw"/>
<div>
<h3 className="font-headline font-bold text-lg leading-none tracking-tight">Elena Vance</h3>
<p className="text-xs text-slate-500 mt-1">Lead Researcher • 5h ago</p>
</div>
</div>
<button className="material-symbols-outlined text-slate-400">more_horiz</button>
</div>
<p className="text-on-surface-variant text-sm leading-relaxed">
              Just finished reading the latest paper on ethical constraints in large language models. It's fascinating how the "Architectural Pulse" of our current systems dictates their limitations. Anyone up for a deep dive discussion on Discord tonight?
            </p>
<div className="flex items-center gap-6 pt-2 border-t border-white/5 pt-4">
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="thumb_up">thumb_up</span>
<span className="text-xs font-bold uppercase tracking-tighter">89</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="chat_bubble">chat_bubble</span>
<span className="text-xs font-bold uppercase tracking-tighter">12</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="share">share</span>
</button>
</div>
</div>
</article>
{/*  Project Post 2 (Bento Style)  */}
<article className="glass-card rounded-xl overflow-hidden border border-outline-variant/10 transition-transform duration-300 hover:scale-[1.01]">
<div className="p-6 space-y-4">
<div className="flex justify-between items-start">
<div className="flex gap-3">
<div className="w-10 h-10 bg-tertiary-container rounded flex items-center justify-center">
<span className="material-symbols-outlined text-white" data-icon="eco">eco</span>
</div>
<div>
<h3 className="font-headline font-bold text-lg leading-none tracking-tight">Terraform DAO</h3>
<p className="text-xs text-slate-500 mt-1">Environmental Op • 12h ago</p>
</div>
</div>
<button className="material-symbols-outlined text-slate-400">more_horiz</button>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="space-y-4">
<p className="text-on-surface-variant text-sm leading-relaxed">
                        Launching the sustainable credits marketplace. Every transaction directly funds reforestation efforts in the Amazon basin. Join the green revolution.
                    </p>
<a href="project_desc.html" className="w-full px-6 py-3 bg-primary text-on-primary font-headline font-bold text-xs tracking-widest uppercase rounded-lg hover:brightness-110 active:scale-95 transition-all no-underline block text-center">
                        Explore Mission
                    </a>
</div>
<div className="rounded-lg overflow-hidden h-32 bg-surface-container-lowest">
<img className="w-full h-full object-cover" data-alt="misty mountain peak at dawn with lush green forests and epic scale atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj-2Sm9kye3AQxEh1DcD3xAApQdhlfYjm8vbWCBeV4OzGFPcEWcZ5qpW5yeNRhDpum9kbutrG_uxTaU29PPs0tdBthjEfp37RRcf0dglH5d6vdESZgXd6AVrtZwOy1Bv-fRW-RM8EKwOtl4yswxN0tRAPnC-FQqsIEPrbfuRXiSZ2cD5QUDIxn5rH9EBNDlb-0fb8sLycCLOUs4AQwAMOmheR4IMey85M6SP8huiei_wz4bSeraDnwVbnkOMeAGOcJFX2kv66ENAE"/>
</div>
</div>
<div className="flex items-center gap-6 pt-2 border-t border-white/5 pt-4">
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="thumb_up">thumb_up</span>
<span className="text-xs font-bold uppercase tracking-tighter">512</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="chat_bubble">chat_bubble</span>
<span className="text-xs font-bold uppercase tracking-tighter">45</span>
</button>
<button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-[20px]" data-icon="share">share</span>
</button>
</div>
</div>
</article>
</div>
</main>
{/*  Right Sidebar: Trending  */}
<aside className="hidden xl:flex flex-col h-full w-80 p-6 space-y-8 bg-[#0E0E13] border-l border-white/5 overflow-y-auto">
<div className="space-y-6">
<h2 className="font-headline font-black text-xl text-primary tracking-tight">Trending </h2>
<div className="space-y-6">
<div className="group cursor-pointer">
<span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Technology • Trending</span>
<h4 className="text-sm font-bold mt-1 group-hover:text-primary transition-colors">#QuantumResilience</h4>
<p className="text-[11px] text-slate-400 mt-1">4.2k Operatives discussing</p>
</div>
<div className="group cursor-pointer">
<span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Ethics • High Engagement</span>
<h4 className="text-sm font-bold mt-1 group-hover:text-primary transition-colors">AI Consciousness Bill</h4>
<p className="text-[11px] text-slate-400 mt-1">2.1k active threads</p>
</div>
<div className="group cursor-pointer">
<span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Projects • New Launch</span>
<h4 className="text-sm font-bold mt-1 group-hover:text-primary transition-colors">Stellar Link v2.0</h4>
<p className="text-[11px] text-slate-400 mt-1">843 missions initiated</p>
</div>
<div className="group cursor-pointer">
<span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global • Security</span>
<h4 className="text-sm font-bold mt-1 group-hover:text-primary transition-colors">Data Sovereign Protocol</h4>
<p className="text-[11px] text-slate-400 mt-1">1.5k contributors</p>
</div>
</div>
<button className="w-full py-2 text-xs font-bold text-slate-500 hover:text-primary transition-colors text-left px-0">
          Show More Trends
        </button>
</div>
<div className="p-4 glass-card rounded-lg border border-primary-container/20 space-y-3"><div className="flex justify-between items-center mb-4">
<h4 className="text-xs font-bold text-primary uppercase tracking-widest">Your Log</h4>
<a className="text-[10px] text-slate-500 hover:text-primary transition-colors flex items-center gap-0.5" href="#">View All <span className="text-[8px]">↗</span></a>
</div>
<div className="space-y-3">
<div className="flex items-center gap-3">
<div className="w-4 h-4 rounded-full border border-primary flex items-center justify-center bg-[#1946b0]">
<span className="material-symbols-outlined text-[12px] text-white font-bold">check</span>
</div>
<span className="text-xs text-slate-500 line-through">Review NeuralLink consensus layer</span>
</div>
<div className="flex items-center gap-3">
<div className="w-4 h-4 rounded-full border border-white/30"></div>
<span className="text-xs text-white">Update Terraform mission log</span>
</div>
<div className="flex items-center gap-3">
<div className="w-4 h-4 rounded-full border border-white/30"></div>
<span className="text-xs text-white">Discord community deep dive</span>
</div>
</div>
<div className="mt-4 pt-4 border-t border-white/5">
<input className="w-full bg-transparent border-none p-0 text-[11px] text-slate-500 placeholder:text-slate-600 focus:ring-0 cursor-text" placeholder="+ Add new task..." type="text"/>
</div></div>
<footer className="mt-auto pt-8 border-t border-white/5 flex flex-col items-center justify-center space-y-4 w-full">
<div className="flex gap-4 font-['Manrope'] text-[10px] uppercase tracking-widest text-slate-600">
<a className="hover:text-[#1946B0] transition-colors" href="#">Privacy</a>
<a className="hover:text-[#1946B0] transition-colors" href="#">Terms</a>
<a className="hover:text-[#1946B0] transition-colors" href="#">Support</a>
</div>
<p className="font-['Manrope'] text-[10px] uppercase tracking-widest text-slate-600 opacity-80">© 2024 Stitch Community</p>
</footer>
</aside>
</div>
{/*  Mobile Bottom Nav  */}
<nav className="md:hidden fixed bottom-0 w-full bg-[#131318]/95 backdrop-blur-xl border-t border-white/5 h-16 flex items-center justify-around z-50">
<button className="material-symbols-outlined text-[#B5C4FF]" data-icon="home">home</button>
<button className="material-symbols-outlined text-slate-400" data-icon="search">search</button>
<button className="material-symbols-outlined text-slate-400" data-icon="add_box">add_box</button>
<button className="material-symbols-outlined text-slate-400" data-icon="notifications">notifications</button>
<button className="material-symbols-outlined text-slate-400" data-icon="person">person</button>
</nav>

{/*  State 2: Mega Modal Workspace  */}
<div id="mega-modal-overlay" className="fixed inset-0 z-[100] flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300" style={{ backdropFilter: 'blur(12px)', background: 'rgba(0, 0, 0, 0.6)' }}>
  <div id="mega-modal-container" className="w-[85vw] max-w-[1400px] h-[90vh] bg-[#0E0E13] rounded-[16px] shadow-2xl border border-white/10 flex flex-col overflow-hidden transform scale-95 transition-all duration-300">
    {/*  Header  */}
    <div className="flex justify-between items-center px-4 py-4 border-b border-white/5 bg-[#131318]">
      <h2 className="font-headline font-bold text-lg text-white">Project Pings Workspace</h2>
      <button id="close-mega-modal-btn" className="material-symbols-outlined text-slate-400 hover:text-white transition-colors">close_fullscreen</button>
    </div>

    {/*  3-Column Layout  */}
    <div className="flex-1 flex overflow-hidden">
      
      {/*  Col 1: Inbox (25%)  */}
      <div className="w-1/4 flex flex-col border-r border-white/10 bg-[#0E0E13]">
        <div className="p-4 border-b border-white/10">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-slate-500 text-sm">search</span>
            <input type="text" placeholder="Search contacts..." className="w-full bg-[#1b1b20] border-none rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder:text-slate-500 focus:ring-1 focus:ring-[#1946b0] transition-all" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/*  Active Chat Row  */}
          <div className="flex items-center gap-3 p-4 bg-white/5 border-l-2 border-[#b5c4ff] cursor-pointer hover:bg-white/10 transition-colors">
            <img className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rTm_XzN-7zLBytk6YywTJhC1bbkGIM-YMFKxr_aNYW4ezCbstty9H5vcU45fONagfDiMjh3Lsc9cDpnE_qcVLHaq57Zkm1IPx62diiy3sTG9Fnjkr6RiZBut0CyuSB164ydjdw4aUcbZG_YmX-hVL32V1ajJ1vHhmonAv59b791zDczYORB4QmZ92Rri2o_-EZ09q-IJlphiICRuOeHtHQTzzZSnQGF-QqSZTk8imSy3jpmImtoyEZBuT_2xArXHwsPEbp8Mpw" />
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white truncate">Elena Vance</h4>
                <span className="text-[10px] text-slate-500">10:42 AM</span>
              </div>
              <p className="text-xs text-slate-400 truncate mt-1">Reviewing the consensus layer...</p>
            </div>
          </div>
          {/*  Inactive Chat Row  */}
          <div className="flex items-center gap-3 p-4 border-l-2 border-transparent border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#1946b0] flex items-center justify-center text-white text-sm font-bold">AC</div>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white truncate">Alex Chen</h4>
                <span className="text-[10px] text-slate-500">Yesterday</span>
              </div>
              <p className="text-xs text-[#b5c4ff] font-bold truncate mt-1">Deploying the new smart contracts...</p>
            </div>
          </div>
          {/*  Inactive Chat Row 2  */}
          <div className="flex items-center gap-3 p-4 border-l-2 border-transparent border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#1b1b20] flex items-center justify-center text-slate-400 text-sm font-bold">SJ</div>
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-slate-400 truncate">Sarah Jenkins</h4>
                <span className="text-[10px] text-slate-500">Mon</span>
              </div>
              <p className="text-xs text-slate-500 truncate mt-1">Got it, thanks.</p>
            </div>
          </div>
        </div>
      </div>

      {/*  Col 2: Main Comms Area (50%)  */}
      <div className="w-1/2 flex flex-col border-r border-white/10 bg-[#0E0E13]">
        {/*  Thread Header  */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-white/10 bg-[#131318]">
          <div className="flex items-center gap-3">
            <img className="w-10 h-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rTm_XzN-7zLBytk6YywTJhC1bbkGIM-YMFKxr_aNYW4ezCbstty9H5vcU45fONagfDiMjh3Lsc9cDpnE_qcVLHaq57Zkm1IPx62diiy3sTG9Fnjkr6RiZBut0CyuSB164ydjdw4aUcbZG_YmX-hVL32V1ajJ1vHhmonAv59b791zDczYORB4QmZ92Rri2o_-EZ09q-IJlphiICRuOeHtHQTzzZSnQGF-QqSZTk8imSy3jpmImtoyEZBuT_2xArXHwsPEbp8Mpw" />
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">Elena Vance <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div></h3>
              <p className="text-[11px] text-slate-400 italic">Elena is typing...</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-slate-400 hover:text-white transition-colors">more_vert</button>
          </div>
        </div>
        
        {/*  Thread Feed  */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6 flex flex-col [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700/50 [&::-webkit-scrollbar-thumb]:rounded-full">
          
          {/*  Received Group  */}
          <div className="flex flex-col gap-1 items-start max-w-[80%] group">
            <div className="flex items-center gap-2">
              <div className="bg-[#1b1b20] text-on-surface-variant text-sm p-4 rounded-2xl rounded-tl-sm border border-white/5 leading-relaxed relative">
                Hey! Can you check the state machine implementation? I keep getting a transition error on the auth flow.
                {/*  1-Click Task Creation Button  */}
                <button className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-surface-container-high border border-white/10 p-1.5 rounded-md hover:bg-white/10 flex items-center justify-center group/btn" title="Convert to Task">
                  <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover/btn:text-[#b5c4ff]">add_task</span>
                </button>
              </div>
            </div>
            <span className="text-[10px] text-slate-500 pl-1">10:35 AM</span>
          </div>

          {/*  Native Code Block (Received)  */}
          <div className="flex flex-col gap-1 items-start max-w-[90%] group">
            <div className="bg-[#1b1b20] text-on-surface-variant text-sm p-4 rounded-2xl rounded-tl-sm border border-white/5 leading-relaxed relative w-full">
              Here is the specific part throwing the error:
              
              <div className="mt-3 bg-black rounded-lg border border-white/10 overflow-hidden text-xs relative">
                <div className="flex justify-between items-center bg-[#131318] px-4 py-2 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">TS</span>
                    <span className="text-slate-400 font-mono text-xs">authMachine.ts</span>
                  </div>
                  <button className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-white/5 text-slate-400 hover:text-white transition-colors" title="Copy Code">
                    <span className="material-symbols-outlined text-[14px]">content_copy</span>
                  </button>
                </div>
                <div className="p-4 font-mono overflow-x-auto text-slate-300 leading-relaxed whitespace-pre">
<span className="text-[#ff7b72]">export const</span> authMachine = setup({
  types: { context: {} <span className="text-[#ff7b72]">as</span> AuthContext },
  guards: {
    isTokenValid: ({ context }) => <span className="text-[#79c0ff]">validateToken</span>(context.token),
  }
}).createMachine({
  id: <span className="text-[#a5d6ff]">'auth'</span>,
  initial: <span className="text-[#a5d6ff]">'checking'</span>,
  <span className="text-[#8b949e]">/* State definitions here */</span>
});</div>
              </div>
              
              {/*  1-Click Task Creation Button  */}
              <button className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-surface-container-high border border-white/10 p-1.5 rounded-md hover:bg-white/10 flex items-center justify-center group/btn" title="Convert to Task">
                <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover/btn:text-[#b5c4ff]">add_task</span>
              </button>
            </div>
            <span className="text-[10px] text-slate-500 pl-1">10:38 AM</span>
          </div>

          {/*  Sent Group  */}
          <div className="flex flex-col gap-1 items-end self-end max-w-[80%]">
            <div className="bg-[#1946b0] text-white text-sm p-4 rounded-2xl rounded-tr-sm shadow-lg shadow-blue-900/20 leading-relaxed">
              I see it. You need to provide the token in the guard's input object. I'll patch it and push to the branch. Give me 10 mins.
            </div>
            <div className="flex items-center gap-1.5 pr-1">
              <span className="text-[10px] text-slate-500">10:41 AM</span>
              <span className="text-[10px] text-slate-500 italic">Seen</span>
            </div>
          </div>

          {/*  Received Group  */}
          <div className="flex flex-col gap-1 items-start max-w-[80%] group">
            <div className="bg-[#1b1b20] text-on-surface-variant text-sm p-4 rounded-2xl rounded-tl-sm border border-white/5 leading-relaxed relative">
              Perfect, standing by. I also uploaded the updated design assets in Figma.
              {/*  1-Click Task Creation Button  */}
              <button className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-surface-container-high border border-white/10 p-1.5 rounded-md hover:bg-white/10 flex items-center justify-center group/btn" title="Convert to Task">
                <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover/btn:text-[#b5c4ff]">add_task</span>
              </button>
            </div>
            <span className="text-[10px] text-slate-500 pl-1">10:42 AM</span>
          </div>

        </div>

        {/*  Input Bar  */}
        <div className="p-4 bg-[#131318] border-t border-white/5">
          <div className="flex items-center gap-3 bg-[#1b1b20] p-2 rounded-full border border-white/5">
            <button className="material-symbols-outlined text-slate-400 hover:text-white p-2 transition-colors ml-1">sentiment_satisfied</button>
            <button className="material-symbols-outlined text-slate-400 hover:text-white p-2 transition-colors">attach_file</button>
            <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none text-sm text-white focus:ring-0 placeholder:text-slate-500" />
            <button className="material-symbols-outlined text-slate-400 hover:text-white p-2 transition-colors">mic</button>
            <button className="bg-[#1946b0] text-white p-2 rounded-full flex items-center justify-center hover:brightness-110 transition-all ml-2 shadow-lg shadow-[#1946b0]/20 mr-1">
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
      </div>

      {/*  Col 3: Project Hub (25%)  */}
      <div className="w-1/4 flex flex-col bg-[#0E0E13]">
        
        {/*  Section A: Asset Vault  */}
        <div className="flex-1 flex flex-col border-b border-white/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">Project Links</h3>
            <button className="material-symbols-outlined text-slate-400 hover:text-white text-[16px] transition-colors">add</button>
          </div>
          <div className="space-y-3 overflow-y-auto no-scrollbar">
            {/*  Figma Link  */}
            <a href="#" className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg border border-white/5 hover:border-white/20 transition-all group no-underline">
              <div className="w-8 h-8 rounded bg-[#131318] flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-[#F24E1E] text-[18px]">draw</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="text-xs font-bold text-white truncate group-hover:text-[#b5c4ff] transition-colors">Auth Flow UI V2</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Figma Design File</p>
              </div>
            </a>
            {/*  GitHub Link  */}
            <a href="#" className="flex items-center gap-3 p-3 bg-surface-container-low rounded-lg border border-white/5 hover:border-white/20 transition-all group no-underline">
              <div className="w-8 h-8 rounded bg-[#131318] flex items-center justify-center border border-white/5">
                <span className="material-symbols-outlined text-white text-[18px]">code</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="text-xs font-bold text-white truncate group-hover:text-[#b5c4ff] transition-colors">NeuralLink / Consensus</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">GitHub Repository</p>
              </div>
            </a>
          </div>
        </div>

        {/*  Section B: Action Items  */}
        <div className="flex-1 flex flex-col p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-[#b5c4ff] uppercase tracking-widest">Project Tasks</h3>
            <button className="material-symbols-outlined text-slate-400 hover:text-white text-[16px] transition-colors">more_horiz</button>
          </div>
          <div className="space-y-3 overflow-y-auto no-scrollbar">
            {/*  Task 1  */}
            <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded-lg border border-white/5 hover:border-white/20 transition-all group">
              <input type="checkbox" className="mt-0.5 bg-[#131318] border-white/20 rounded text-[#1946b0] focus:ring-0 focus:ring-offset-0 cursor-pointer" />
              <div className="flex-1">
                <p className="text-xs text-white leading-tight">Fix state machine transition error on auth flow.</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] text-[#b5c4ff] bg-[#1946b0]/30 px-2 py-0.5 rounded-full">High</span>
                  <span className="text-[10px] text-slate-500">From: Elena</span>
                </div>
              </div>
            </div>
            {/*  Task 2  */}
            <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded-lg border border-white/5 hover:border-white/20 transition-all group">
              <input type="checkbox" checked className="mt-0.5 bg-[#131318] border-white/20 rounded text-[#1946b0] focus:ring-0 focus:ring-offset-0 cursor-pointer" />
              <div className="flex-1">
                <p className="text-xs text-slate-500 leading-tight line-through">Review design assets in Figma</p>
              </div>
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
