import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-grow pt-24 pb-16 px-6 sm:px-8 max-w-[1400px] mx-auto w-full">
      {/* Asymmetric Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Core Narrative (8 cols) */}
        <div className="lg:col-span-8 space-y-16">
          {/* 1. Hero / Header Area */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <span className="bg-primary-container/20 border border-primary-container/30 text-primary px-3 py-1 rounded-md text-[0.875rem] font-headline tracking-widest uppercase shadow-[0_0_12px_rgba(25,70,176,0.15)]">
                Building Phase
              </span>
            </div>
            <h1 className="font-display text-5xl font-bold text-on-surface leading-tight">
              NeuralLink Protocol
            </h1>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high outline outline-1 outline-outline-variant/20">
                <img alt="Avatar of Elena Vance" className="w-full h-full object-cover" data-alt="A professional headshot of a confident female lead researcher" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsv6VOJMNXVX7szyrBjVwWiny24PiPI8G8kJffv2E7em6g7LMINYbFmZX7KtuRJEGnoYWvtCyf3hrIsiTp72rQczLNmxe8aPErwOEn7EEDsLqj7L4FNi_i7yg-4jlEdm5TTb28DuWj-XzJXWh6zCU_Mdk_XlIUGdiohs7UpAzd02blaQSyHgK6ZSTNWkFoU3sXFCx1g51M13Ct4PptnrOswjMluMkyF6NbIDbvbPIVT9d0p8Dvd_YOLN9Zt2nCzH61WLpB6mvPu9w" />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.75rem] text-on-surface-variant uppercase tracking-wider">Lead Architect</span>
                <span className="text-base font-medium text-on-surface">By Elena Vance</span>
              </div>
            </div>
          </section>

          {/* 2. Deep Dive (Mission & Problem) */}
          <section className="bg-surface-container-low rounded-xl p-8 lg:p-10 border border-outline-variant/15 relative overflow-hidden group hover:bg-surface-container-high transition-colors duration-500">
            {/* Subtle glass gradient texture */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 space-y-10">
              <div className="space-y-4">
                <h2 className="font-headline text-3xl font-bold text-on-surface flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" data-icon="explore">explore</span>
                  The Mission
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed max-w-3xl">
                  We're officially opening the alpha phase for the NeuralLink bridge. The primary objective is to construct a decentralized, highly resilient infrastructure layer capable of executing cross-chain identity verification seamlessly. By leveraging advanced zero-knowledge proof architectures, we aim to eliminate centralized points of failure in global consensus networks.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-headline text-xl font-bold text-on-surface">The Problem Statement</h3>
                <p className="text-base text-on-surface-variant leading-relaxed max-w-3xl">
                  Current bridging solutions are vulnerable to multi-sig exploits and suffer from significant latency during identity resolution. The "Architectural Pulse" of legacy systems restricts interoperability, creating isolated silos rather than a unified digital ecosystem. We need a trustless layer that verifies identity without exposing the underlying data payload.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Timeline Tracker */}
          <section className="space-y-6 pt-4">
            <h3 className="font-headline text-xl font-bold text-on-surface tracking-wide uppercase text-[0.875rem]">Project Trajectory</h3>
            <div className="relative flex items-center w-full">
              {/* Connecting Line Background */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-surface-container-highest z-0"></div>
              {/* Connecting Line Active */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[60%] h-[2px] bg-primary z-0 shadow-[0_0_8px_rgba(181,196,255,0.4)]"></div>
              {/* Nodes */}
              <div className="relative z-10 flex justify-between w-full">
                {/* Done */}
                <div className="flex flex-col items-center gap-3 group">
                  <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-surface shadow-[0_0_12px_rgba(25,70,176,0.3)]"></div>
                  <span className="text-[0.75rem] text-primary font-medium tracking-wide">Ideation</span>
                </div>
                {/* Done */}
                <div className="flex flex-col items-center gap-3 group">
                  <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-surface shadow-[0_0_12px_rgba(25,70,176,0.3)]"></div>
                  <span className="text-[0.75rem] text-primary font-medium tracking-wide">Designing</span>
                </div>
                {/* Active */}
                <div className="flex flex-col items-center gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-surface border-2 border-primary flex items-center justify-center ring-4 ring-surface shadow-[0_0_16px_rgba(181,196,255,0.5)]">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  </div>
                  <span className="text-[0.75rem] text-on-surface font-bold tracking-wide">Coding</span>
                </div>
                {/* Upcoming */}
                <div className="flex flex-col items-center gap-3 group">
                  <div className="w-4 h-4 rounded-full bg-surface-container-highest ring-4 ring-surface"></div>
                  <span className="text-[0.75rem] text-on-surface-variant font-medium tracking-wide">Launch</span>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Project Resources (Bento Grid Style) */}
          <section className="space-y-6 pt-8">
            <h3 className="font-headline text-xl font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-outline" data-icon="folder_open">folder_open</span>
              Assets &amp; Resources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a className="flex items-center gap-4 bg-surface-container-lowest p-5 rounded-lg border border-outline-variant/10 hover:bg-surface-container-low transition-colors duration-300 group" href="#">
                <div className="w-12 h-12 rounded-md bg-secondary-container/30 flex items-center justify-center text-secondary group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined" data-icon="description">description</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-on-surface">Pitch Deck.pdf</h4>
                  <span className="text-[0.75rem] text-on-surface-variant">Last updated 2 days ago</span>
                </div>
              </a>
              <a className="flex items-center gap-4 bg-surface-container-lowest p-5 rounded-lg border border-outline-variant/10 hover:bg-surface-container-low transition-colors duration-300 group" href="#">
                <div className="w-12 h-12 rounded-md bg-tertiary-container/20 flex items-center justify-center text-tertiary group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined" data-icon="link">link</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-on-surface">Prototype.fig</h4>
                  <span className="text-[0.75rem] text-on-surface-variant">Figma working file</span>
                </div>
              </a>
            </div>
          </section>

          {/* 5. Squad */}
          <section className="space-y-6 pt-8">
            <h3 className="font-headline text-xl font-bold text-on-surface">The Squad</h3>
            <div className="flex flex-wrap gap-6">
              {/* Member 1 */}
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-full border border-outline-variant/10">
                <img alt="Marcus Thorne" className="w-8 h-8 rounded-full object-cover" data-alt="A headshot of a young male software developer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1cREH594pWagN6kdFC46bo9dKAcbwdXsXAZIvGNATmh3yFIjeWSIT5GaQoX0F74FmvXKYz_Jf8RgnRX9sQa1cmOWNnSUstrQjfO_ZY86KUntGEd9u4Q65k-c_gYiDO-ErdiLxZJh_SkQWENKy4eDNVDdvQgCsdnHS7SthytYvWy1HeTGnFSZhM7DXj4byoQnnrxGi7ori9YAF0tUG4du6joG0nWR0jqWjx6ycdRk6qXRqy-zo_a33vrvhpftc0QbYrg5dutUJYWs" />
                <div className="flex flex-col">
                  <span className="text-base font-medium text-on-surface leading-none">Marcus Thorne</span>
                  <span className="text-[0.75rem] text-on-surface-variant">Architect</span>
                </div>
              </div>
              {/* Member 2 */}
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-full border border-outline-variant/10">
                <img alt="Sarah Chen" className="w-8 h-8 rounded-full object-cover" data-alt="A headshot of a female UI designer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAAO1-kAucdymS5MTiSPqBgMPIDTBWfBHK7mHPMaNOQ1wJHbV4qCjQ-aaPtbyPTQJP8Rkp3EUWFaZsx5z5DRCbSWDwr4Afag-aiVyUq5X9uwLrRtwcUxInSV6uQHgD4nIjUMi_QSyKVxgKajJ3M0ZYvkgAg8xvuDI3e5qs0Z1NB4gHJDSEGnPhOZ8v6vsddvF66mG-AwX2tva7AnN26nffRhVG-H8THZ2ldGkkspHBuOsUw26GCDx3U007Yx2eIjYxBQJQa6mPiyI" />
                <div className="flex flex-col">
                  <span className="text-base font-medium text-on-surface leading-none">Sarah Chen</span>
                  <span className="text-[0.75rem] text-on-surface-variant">Protocol Engineer</span>
                </div>
              </div>
            </div>
          </section>
        </div> {/* End Left Column */}

        {/* Right Column: Actions & Metadata (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          {/* Action Board (Sticky Container) */}
          <div className="sticky top-24 space-y-8">
            {/* Call to Action Module */}
            <div className="bg-surface-container-highest/60 backdrop-blur-2xl rounded-xl p-6 border border-outline-variant/20 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
              <div className="space-y-4">
                <button className="w-full bg-primary-container text-on-primary rounded-lg px-6 py-4 font-headline font-bold text-lg hover:bg-primary-container/90 hover:shadow-[0_0_20px_rgba(25,70,176,0.4)] transition-all duration-300 flex items-center justify-center gap-2">
                  Apply to Join <span className="material-symbols-outlined text-xl" data-icon="send">send</span>
                </button>
                <button className="w-full bg-transparent border border-outline-variant/30 text-on-surface rounded-lg px-6 py-3 font-body font-medium hover:bg-surface-container-low hover:border-outline-variant/60 transition-all duration-200">
                  Message the Lead
                </button>
              </div>
              <div className="mt-6 pt-6 border-t border-outline-variant/15 flex justify-between items-center text-[0.75rem] text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm" data-icon="visibility">visibility</span> 240 Views
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> 45 Saves
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm" data-icon="history">history</span> Started 2 weeks ago
                </span>
              </div>
            </div>

            {/* 6. Open Roles */}
            <div className="space-y-4">
              <h3 className="font-headline text-lg font-bold text-on-surface uppercase tracking-wider text-[0.875rem] pl-1">Open Positions</h3>
              <div className="space-y-3">
                {/* Role Card 1 */}
                <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant/10 hover:border-outline-variant/30 hover:bg-surface-container-low transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-headline font-bold text-on-surface group-hover:text-primary transition-colors">UI/UX Designer</h4>
                    <span className="bg-surface-variant text-on-surface-variant text-[10px] px-2 py-1 rounded-sm uppercase tracking-widest">5 hrs/week</span>
                  </div>
                  <div className="space-y-2 mt-3 text-[0.75rem]">
                    <div className="flex items-start gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] mt-0.5 text-outline" data-icon="build">build</span>
                      <span>Skills: Figma, React, Design Systems</span>
                    </div>
                    <div className="flex items-start gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] mt-0.5 text-outline" data-icon="redeem">redeem</span>
                      <span>Perks: Equity, Direct Mentorship</span>
                    </div>
                  </div>
                </div>
                {/* Role Card 2 */}
                <div className="bg-surface-container-lowest rounded-lg p-5 border border-outline-variant/10 hover:border-outline-variant/30 hover:bg-surface-container-low transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-headline font-bold text-on-surface group-hover:text-primary transition-colors">Backend Developer</h4>
                    <span className="bg-surface-variant text-on-surface-variant text-[10px] px-2 py-1 rounded-sm uppercase tracking-widest">10 hrs/week</span>
                  </div>
                  <div className="space-y-2 mt-3 text-[0.75rem]">
                    <div className="flex items-start gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] mt-0.5 text-outline" data-icon="terminal">terminal</span>
                      <span>Skills: Rust, Node.js, Cryptography</span>
                    </div>
                    <div className="flex items-start gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-[16px] mt-0.5 text-outline" data-icon="redeem">redeem</span>
                      <span>Perks: Token Allocation, Core Team</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. Tech Stack */}
            <div className="space-y-4 pt-4">
              <h3 className="font-headline text-lg font-bold text-on-surface uppercase tracking-wider text-[0.875rem] pl-1">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-secondary-container/40 border border-secondary-container text-on-secondary-container px-3 py-1.5 rounded-md text-[0.75rem] font-medium">React</span>
                <span className="bg-secondary-container/40 border border-secondary-container text-on-secondary-container px-3 py-1.5 rounded-md text-[0.75rem] font-medium">Tailwind CSS</span>
                <span className="bg-secondary-container/40 border border-secondary-container text-on-secondary-container px-3 py-1.5 rounded-md text-[0.75rem] font-medium">Rust</span>
                <span className="bg-secondary-container/40 border border-secondary-container text-on-secondary-container px-3 py-1.5 rounded-md text-[0.75rem] font-medium">Python</span>
                <span className="bg-secondary-container/40 border border-secondary-container text-on-secondary-container px-3 py-1.5 rounded-md text-[0.75rem] font-medium">Zero-Knowledge Proofs</span>
              </div>
            </div>
          </div>
        </div> {/* End Right Column */}
      </div>
    </div>
  );
};

export default ProjectDetail;
