import React from 'react';
import { Link } from 'react-router-dom';

const InlineCode = ({ children }) => (
  <code className="bg-[#1b1b20] text-gray-300 px-1.5 py-0.5 rounded text-[0.85em] font-mono border border-[#434653]/30">
    {children}
  </code>
);

const About = () => {
  return (
    <div className="min-h-screen bg-[#131318] text-on-surface py-16 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* ── Header ── */}
        <header className="space-y-6">
          <h1 className="text-5xl font-black text-white font-['Space_Grotesk'] tracking-tight">
            VSearch_Protocol
          </h1>
          
          <div className="flex flex-wrap gap-3">
            <span className="font-mono text-xs px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
              Status: Active Build
            </span>
            <span className="font-mono text-xs px-3 py-1 bg-[#1946b0]/10 text-[#b5c4ff] border border-[#1946b0]/30 rounded-md">
              Ecosystem: VIT Chennai
            </span>
          </div>

          <blockquote className="border-l-4 border-[#1946b0] pl-6 py-2 bg-gradient-to-r from-[#1946b0]/5 to-transparent">
            <p className="text-lg text-gray-400 font-['Manrope'] italic leading-relaxed">
              "VSearch is an exclusive, professional social platform engineered specifically for the academic community."
            </p>
          </blockquote>
        </header>

        {/* ── Overview & Problem Statement ── */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-['Space_Grotesk'] pb-3 border-b border-[#434653]/40">
            ## Overview & Problem Statement
          </h2>
          <div className="space-y-4 text-gray-300 font-['Manrope'] leading-relaxed text-base">
            <p>
              The platform addresses the common problem associated with finding suitable peers for academic and extracurricular technical projects. Its primary objective is to facilitate academic networking, streamline project collaboration, and foster research partnerships among students, faculty, and alumni.
            </p>
            <p>
              By providing a centralized and <InlineCode>domain-specific</InlineCode> networking environment, VSearch bridges the gap between students seeking skilled teammates, faculty members looking for dedicated research assistants, and alumni eager to offer mentorship. Key functionalities include academic profile building, algorithmic project matching based on technical skills, and targeted, domain-specific search capabilities.
            </p>
          </div>
        </section>

        {/* ── Competitive Advantage ── */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-['Space_Grotesk'] pb-3 border-b border-[#434653]/40">
            ## Competitive Advantage
          </h2>
          <ul className="space-y-5 text-gray-300 font-['Manrope'] leading-relaxed list-disc list-outside ml-5">
            <li className="pl-2">
              <strong className="text-white font-['Space_Grotesk']">Project Building vs. Job Seeking:</strong> Unlike LinkedIn's focus on employment, VSearch is dedicated strictly to active project development and practical skill building.
            </li>
            <li className="pl-2">
              <strong className="text-white font-['Space_Grotesk']">Hyper-Personalized for VIT Chennai:</strong> We replace global networking noise with a closed, highly relevant ecosystem tailored specifically for our college environment.
            </li>
            <li className="pl-2">
              <strong className="text-white font-['Space_Grotesk']">Seamless Partner Discovery:</strong> VSearch acts as a direct matchmaking utility, connecting students instantly based on the specific technical skills required for their current projects.
            </li>
            <li className="pl-2">
              <strong className="text-white font-['Space_Grotesk']">Collaboration-First Networking:</strong> Professional connections are built organically through hands-on teamwork and shared project execution, rather than passive social feeds.
            </li>
            <li className="pl-2">
              <strong className="text-white font-['Space_Grotesk']">One-Stop Campus Solution:</strong> We provide a single, centralized hub for all project-related needs—from ideation and team formation to final showcasing within the university.
            </li>
          </ul>
        </section>

        {/* ── Architecture & Core Team ── */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-['Space_Grotesk'] pb-3 border-b border-[#434653]/40">
            ## Architecture & Core Team
          </h2>
          
          <div className="bg-[#0e0e13] border border-[#434653]/40 rounded-xl p-6 font-mono text-sm shadow-inner overflow-x-auto">
            <div className="flex flex-col gap-4 text-gray-300">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-[#b5c4ff] w-48 shrink-0">Problem Statement & Pitch Refinement:</span>
                <span className="text-emerald-400">Arnav Semwal</span>
              </div>
              <div className="w-full h-px bg-[#434653]/20" />
              
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-[#b5c4ff] w-48 shrink-0">UI/UX Design & Frontend Architecture:</span>
                <span className="text-emerald-400">Arnav Semwal & Anushka Srivastava</span>
              </div>
              <div className="w-full h-px bg-[#434653]/20" />

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="text-[#b5c4ff] w-48 shrink-0">Backend Architecture & Scaling:</span>
                <span className="text-emerald-400">Suyash Srivastava & Shashwat Siddhant</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Getting Started (CTA) ── */}
        <section className="pt-8 pb-12 space-y-6">
          <h2 className="text-2xl font-bold text-white font-['Space_Grotesk'] pb-3 border-b border-[#434653]/40">
            ## Getting Started
          </h2>
          <div className="bg-[#1b1b20] border border-[#434653]/30 rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-gray-300 font-['Manrope'] text-lg">
              Ready to push to production?
            </p>
            <Link
              to="/"
              className="shrink-0 bg-[#1946b0] hover:bg-[#1946b0]/90 text-white font-bold px-8 py-3 rounded-lg font-['Space_Grotesk'] tracking-wide transition-all active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">terminal</span>
              Initialize Profile
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
