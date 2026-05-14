import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-16 max-w-[1440px] mx-auto flex gap-6 px-8 relative">
      {/* Left Sidebar: Missions & Controls */}
      <aside className="hidden lg:flex flex-col sticky top-16 h-[calc(100vh-4rem)] w-64 p-4 space-y-6 bg-[#0E0E13] border-r border-white/5 overflow-y-auto">
        <div className="space-y-3">
          <button className="w-full py-3 px-4 bg-primary-container text-white rounded-lg font-headline font-bold text-sm tracking-wide transition-all hover:brightness-110 active:scale-95">
            Discover Projects
          </button>
          <button 
            onClick={() => navigate('/projects/new')}
            className="w-full py-3 px-4 border border-outline-variant/30 text-primary rounded-lg font-headline font-bold text-sm tracking-wide transition-all hover:bg-white/5 active:scale-95">
            Initiate Project&nbsp;
          </button>
        </div>
        <div className="space-y-4">
          <div className="space-y-3 mt-4">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-4">Active Projects</span>
            <div className="space-y-1 px-2">
              <div 
                onClick={() => navigate('/projects/1')}
                className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Orbit UI Launch</span>
              </div>
              <div 
                onClick={() => navigate('/projects/2')}
                className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
                <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Rust Engine Optimizations</span>
              </div>
              <div 
                onClick={() => navigate('/projects/3')}
                className="group cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
                <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">Brand Refresh 2024</span>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-4">Filters</span>
          <div className="flex flex-wrap gap-2 px-2">
            <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">Web3</span>
            <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">AI</span>
            <span className="bg-secondary-container/30 text-on-secondary-container text-[11px] px-3 py-1 rounded-full border border-outline-variant/10">Ethics</span>
            <button className="text-primary text-[11px] px-3 py-1 font-bold">+ More Filters</button>
          </div>
        </div>
        <div className="mt-auto border-t border-white/5 pt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 bg-surface-container-low rounded-lg hover:text-white transition-colors">
            <span className="material-symbols-outlined" data-icon="chat_bubble">chat_bubble</span>
            <span className="text-xs uppercase tracking-widest font-bold">Quick Chat</span>
          </button>
        </div>
      </aside>

      {/* Main Content: Feed */}
      <main className="flex-1 py-8 space-y-12">
        {/* Create Post (Brief) */}
        <div className="glass-card rounded-xl p-6 border border-outline-variant/10">
          <div className="flex gap-4">
            <img className="w-12 h-12 rounded-full object-cover" data-alt="professional male portrait with soft studio lighting and neutral background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDh0Lj7HrfJtHJXEiE82UNKci_rW4-UgtaCZ6MR5X3CgWwgI4ERFAsp08a6qJ-Pyz0Ds-gGHWOmqbkF8dhmzNRdKwWhu1XXigA7vqrQjDtOpYNqkn_H629S-qINGRFN1XiQ-dFpXHe0JZoe0V0LW4mi5MYT6xhRsDEWrADL1aBuarCwacGTLfY4G6vQbzpoToxcvdBA-jOdlBd2515fNZCaKZrBU0y-tWYUyUuSg22l-VTb7S3eRwUpFm7DEaG5TuPFLafrPrAX1Q" alt="User Avatar" />
            <div className="flex-1 bg-surface-container-lowest rounded-lg px-4 py-3 text-slate-500 text-sm flex items-center cursor-pointer hover:bg-surface-variant/30 transition-colors">
              Share a breakthrough or project...
            </div>
          </div>
        </div>

        {/* Feed Section */}
        <div className="space-y-12">
          {/* Project Post */}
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
                <img className="w-full h-full object-cover" data-alt="abstract digital visualization of blockchain network with glowing blue nodes and interconnected lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkNvWPQA2Rfu5imhFlOM9BmOHsyW50avrn0cBuHKyLSMI3WD5k174mBzVQzy6coZ_DYXrfqUT0inF2wibXjjhJ1mVqKvrSy5SZiCYpiJMF--1bbA8NfiJnoRFfSTa_LlJ82tfZqmSHBe0-iI18gWQhXfJivxJtUiyufRfNKEGEWd8mTvDHk17eciHIVsNgOv8UG_pUiODDyRn_pK8hTq4TThlKPR_AypmDJBd4hcnX20ARf_UT7PBA2W7cMsqUjFLBY_Y81x0Fqsc" alt="NeuralLink Graphic" />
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
                <button 
                  onClick={() => navigate('/projects/neural-link')}
                  className="px-6 py-2 bg-primary text-on-primary font-headline font-bold text-xs tracking-widest uppercase rounded-lg hover:brightness-110 active:scale-95 transition-all">
                  Explore
                </button>
              </div>
            </div>
          </article>

          {/* General Post */}
          <article className="glass-card rounded-xl overflow-hidden border border-outline-variant/10 transition-transform duration-300 hover:scale-[1.01]">
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a professional woman with a warm smile in an office setting with natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rTm_XzN-7zLBytk6YywTJhC1bbkGIM-YMFKxr_aNYW4ezCbstty9H5vcU45fONagfDiMjh3Lsc9cDpnE_qcVLHaq57Zkm1IPx62diiy3sTG9Fnjkr6RiZBut0CyuSB164ydjdw4aUcbZG_YmX-hVL32V1ajJ1vHhmonAv59b791zDczYORB4QmZ92Rri2o_-EZ09q-IJlphiICRuOeHtHQTzzZSnQGF-QqSZTk8imSy3jpmImtoyEZBuT_2xArXHwsPEbp8Mpw" alt="Elena Vance" />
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

          {/* Project Post 2 (Bento Style) */}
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
                  <button 
                    onClick={() => navigate('/projects/terraform-dao')}
                    className="w-full px-6 py-3 bg-primary text-on-primary font-headline font-bold text-xs tracking-widest uppercase rounded-lg hover:brightness-110 active:scale-95 transition-all">
                    Explore Mission
                  </button>
                </div>
                <div className="rounded-lg overflow-hidden h-32 bg-surface-container-lowest">
                  <img className="w-full h-full object-cover" data-alt="misty mountain peak at dawn with lush green forests and epic scale atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj-2Sm9kye3AQxEh1DcD3xAApQdhlfYjm8vbWCBeV4OzGFPcEWcZ5qpW5yeNRhDpum9kbutrG_uxTaU29PPs0tdBthjEfp37RRcf0dglH5d6vdESZgXd6AVrtZwOy1Bv-fRW-RM8EKwOtl4yswxN0tRAPnC-FQqsIEPrbfuRXiSZ2cD5QUDIxn5rH9EBNDlb-0fb8sLycCLOUs4AQwAMOmheR4IMey85M6SP8huiei_wz4bSeraDnwVbnkOMeAGOcJFX2kv66ENAE" alt="Terraform DAO Graphic" />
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

      {/* Right Sidebar: Trending */}
      <aside className="hidden xl:flex flex-col sticky top-16 h-[calc(100vh-4rem)] w-80 p-6 space-y-8 bg-[#0E0E13] border-l border-white/5 overflow-y-auto">
        <div className="space-y-6">
          <h2 className="font-headline font-black text-xl text-primary tracking-tight">Trending&nbsp;</h2>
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

        <div className="p-4 glass-card rounded-lg border border-primary-container/20 space-y-3">
          <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Operative Update</h4>
          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            Your profile has been viewed by 12 Strategic Leads in the last 24 hours. Consider updating your Mission Log.
          </p>
          <button className="text-[11px] font-bold text-white border-b border-white/20 pb-0.5">View Stats</button>
        </div>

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
  );
};

export default Dashboard;
