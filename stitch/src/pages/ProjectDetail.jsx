import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

/* ─── Project Data Store ──────────────────────────────────────────────────── */
const PROJECTS = {
  'neurallink-protocol': {
    title: 'NeuralLink Protocol',
    status: 'Building Phase',
    statusColor: 'bg-blue-500/10 border-blue-500/25 text-blue-300',
    lead: {
      name: 'Elena Vance',
      role: 'Lead Architect',
      avatar: 'https://i.pravatar.cc/150?img=47',
    },
    mission:
      "We're officially opening the alpha phase for the NeuralLink bridge. The primary objective is to construct a decentralized, highly resilient infrastructure layer capable of executing cross-chain identity verification seamlessly. By leveraging advanced zero-knowledge proof architectures, we aim to eliminate centralized points of failure in global consensus networks.",
    problem:
      'Current bridging solutions are vulnerable to multi-sig exploits and suffer from significant latency during identity resolution. The "Architectural Pulse" of legacy systems restricts interoperability, creating isolated silos rather than a unified digital ecosystem. We need a trustless layer that verifies identity without exposing the underlying data payload.',
    timeline: [
      { label: 'Ideation', done: true, active: false },
      { label: 'Designing', done: true, active: false },
      { label: 'Coding', done: false, active: true },
      { label: 'Launch', done: false, active: false },
    ],
    resources: [
      { name: 'Pitch Deck.pdf', subtitle: 'Last updated 2 days ago', icon: 'description', color: 'bg-blue-500/10 text-blue-400' },
      { name: 'Prototype.fig', subtitle: 'Figma working file', icon: 'link', color: 'bg-purple-500/10 text-purple-400' },
      { name: 'System Design.doc', subtitle: 'Architecture overview', icon: 'article', color: 'bg-emerald-500/10 text-emerald-400' },
      { name: 'GitHub Repo', subtitle: 'Private — request access', icon: 'code', color: 'bg-amber-500/10 text-amber-400' },
    ],
    squad: [
      { name: 'Marcus Thorne', role: 'Architect', avatar: 'https://i.pravatar.cc/150?img=12', id: 'marcus-thorne' },
      { name: 'Sarah Chen', role: 'Protocol Engineer', avatar: 'https://i.pravatar.cc/150?img=5', id: 'sarah-chen' },
      { name: 'Dev Patel', role: 'ZK Researcher', avatar: 'https://i.pravatar.cc/150?img=33', id: 'dev-patel' },
    ],
    roles: [
      {
        title: 'UI/UX Designer',
        hours: '5 hrs/week',
        skills: ['Figma', 'React', 'Design Systems'],
        perks: 'Equity, Direct Mentorship',
        icon: 'brush',
      },
      {
        title: 'Backend Developer',
        hours: '10 hrs/week',
        skills: ['Rust', 'Node.js', 'Cryptography'],
        perks: 'Token Allocation, Core Team',
        icon: 'terminal',
      },
    ],
    techStack: ['React', 'Tailwind CSS', 'Rust', 'Python', 'Zero-Knowledge Proofs', 'Solidity'],
    stats: { views: 240, saves: 45, started: '2 weeks ago' },
    tags: ['Web3', 'ZKProofs', 'DeFi', 'Infrastructure'],
  },
};

/* ─── Fallback for unknown project IDs ────────────────────────────────────── */
const makeFallback = (id) => ({
  title: id ? id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Unknown Project',
  status: 'Exploration Phase',
  statusColor: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
  lead: { name: 'Anonymous', role: 'Project Lead', avatar: 'https://i.pravatar.cc/150?img=68' },
  mission: 'This project is still being defined. Check back soon for more details about its mission and objectives.',
  problem: 'The exact problem statement is being refined by the team.',
  timeline: [
    { label: 'Ideation', done: true, active: false },
    { label: 'Designing', done: false, active: true },
    { label: 'Coding', done: false, active: false },
    { label: 'Launch', done: false, active: false },
  ],
  resources: [],
  squad: [],
  roles: [{ title: 'Open Role', hours: 'Flexible', skills: ['TBD'], perks: 'Discussed with lead', icon: 'person_add' }],
  techStack: ['TBD'],
  stats: { views: 12, saves: 3, started: 'Recently' },
  tags: ['Open'],
});

/* ─── ProjectDetail Component ─────────────────────────────────────────────── */
const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS[projectId] || makeFallback(projectId);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  const activeIndex = project.timeline.findIndex(t => t.active);
  const progressPercent = activeIndex >= 0 ? (activeIndex / (project.timeline.length - 1)) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#131318]">
      {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
      <div className="border-b border-[#434653]/20 bg-[#131318]/80 backdrop-blur-md sticky top-16 z-30">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-3 flex items-center gap-2 text-xs text-gray-500 font-['Manrope']">
          <Link to="/projects" className="hover:text-[#b5c4ff] transition-colors flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">grid_view</span>
            Projects
          </Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-gray-300 font-semibold truncate">{project.title}</span>
        </div>
      </div>

      {/* ── Main Canvas ───────────────────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ══ LEFT COLUMN ═══════════════════════════════════════════════ */}
          <div className="lg:col-span-8 flex flex-col gap-14">

            {/* 1. Hero ─────────────────────────────────────────────────── */}
            <section className="flex flex-col gap-5">
              {/* Tags row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[11px] font-bold px-3 py-1 rounded-full border font-['Space_Grotesk'] tracking-widest uppercase ${project.statusColor}`}>
                  {project.status}
                </span>
                {project.tags?.map(tag => (
                  <span key={tag} className="text-[11px] font-semibold px-3 py-1 rounded-full border border-[#434653]/30 text-gray-400 font-['Manrope']">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-6xl font-black text-white font-['Space_Grotesk'] tracking-tight leading-[1.05]">
                {project.title}
              </h1>

              {/* Lead Author */}
              <div className="flex items-center gap-4 pt-1">
                <Link to={`/profile/${project.lead.name.toLowerCase().replace(' ', '-')}`}>
                  <img
                    src={project.lead.avatar}
                    alt={project.lead.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-[#1946b0]/30 hover:ring-[#1946b0]/60 transition-all"
                  />
                </Link>
                <div>
                  <p className="text-[11px] text-gray-500 uppercase tracking-widest font-['Manrope']">{project.lead.role}</p>
                  <Link
                    to={`/profile/${project.lead.name.toLowerCase().replace(' ', '-')}`}
                    className="text-sm font-semibold text-white hover:text-[#b5c4ff] transition-colors font-['Space_Grotesk']"
                  >
                    {project.lead.name}
                  </Link>
                </div>
                <div className="ml-auto flex items-center gap-3">
                  <button
                    onClick={() => setSaved(s => !s)}
                    className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border transition-all font-['Space_Grotesk'] ${
                      saved
                        ? 'border-[#1946b0]/50 text-[#b5c4ff] bg-[#1946b0]/10'
                        : 'border-[#434653]/30 text-gray-400 hover:border-[#434653]/60 hover:text-white'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm" style={saved ? { fontVariationSettings: "'FILL' 1" } : {}}>
                      bookmark
                    </span>
                    {saved ? 'Saved' : 'Save'}
                  </button>
                  <button className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border border-[#434653]/30 text-gray-400 hover:border-[#434653]/60 hover:text-white transition-all">
                    <span className="material-symbols-outlined text-sm">share</span>
                    Share
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Mission & Problem ────────────────────────────────────── */}
            <section className="bg-[#1b1b20] border border-[#434653]/25 rounded-2xl p-8 lg:p-10 relative overflow-hidden group hover:border-[#434653]/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1946b0]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative z-10 flex flex-col gap-10">
                <div className="flex flex-col gap-4">
                  <h2 className="text-2xl font-bold text-white font-['Space_Grotesk'] flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#b5c4ff] text-2xl">explore</span>
                    The Mission
                  </h2>
                  <p className="text-gray-400 leading-relaxed font-['Manrope'] text-[15px]">
                    {project.mission}
                  </p>
                </div>
                <div className="flex flex-col gap-4 pt-6 border-t border-[#434653]/20">
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] flex items-center gap-3">
                    <span className="material-symbols-outlined text-red-400 text-xl">report_problem</span>
                    The Problem Statement
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-['Manrope'] text-[15px]">
                    {project.problem}
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Timeline ─────────────────────────────────────────────── */}
            <section className="flex flex-col gap-6">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500 font-['Space_Grotesk']">
                Project Trajectory
              </h3>
              <div className="relative">
                {/* Track */}
                <div className="absolute left-0 top-[18px] w-full h-[2px] bg-[#434653]/30 z-0" />
                {/* Progress */}
                <div
                  className="absolute left-0 top-[18px] h-[2px] bg-[#1946b0] z-0 shadow-[0_0_8px_rgba(25,70,176,0.5)] transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
                {/* Nodes */}
                <div className="relative z-10 flex justify-between">
                  {project.timeline.map((step) => (
                    <div key={step.label} className="flex flex-col items-center gap-3">
                      {step.active ? (
                        <div className="w-9 h-9 rounded-full bg-[#131318] border-2 border-[#1946b0] flex items-center justify-center ring-4 ring-[#1946b0]/10 shadow-[0_0_20px_rgba(25,70,176,0.4)]">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#1946b0] animate-pulse" />
                        </div>
                      ) : step.done ? (
                        <div className="w-7 h-7 rounded-full bg-[#1946b0] flex items-center justify-center shadow-[0_0_12px_rgba(25,70,176,0.4)]">
                          <span className="material-symbols-outlined text-white text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-[#1b1b20] border-2 border-[#434653]/40" />
                      )}
                      <span className={`text-xs font-semibold tracking-wide font-['Manrope'] ${
                        step.active ? 'text-white' : step.done ? 'text-[#b5c4ff]' : 'text-gray-600'
                      }`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Assets & Resources ───────────────────────────────────── */}
            {project.resources.length > 0 && (
              <section className="flex flex-col gap-5">
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                  <span className="material-symbols-outlined text-gray-500 text-xl">folder_open</span>
                  Assets & Resources
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.resources.map(res => (
                    <a
                      key={res.name}
                      href="#"
                      className="flex items-center gap-4 bg-[#1b1b20] border border-[#434653]/20 p-4 rounded-xl hover:border-[#434653]/50 hover:bg-[#1f1f27] transition-all duration-200 group"
                    >
                      <div className={`w-11 h-11 rounded-lg ${res.color} flex items-center justify-center group-hover:scale-105 transition-transform shrink-0`}>
                        <span className="material-symbols-outlined text-xl">{res.icon}</span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-white font-['Space_Grotesk'] truncate">{res.name}</h4>
                        <span className="text-xs text-gray-500 font-['Manrope']">{res.subtitle}</span>
                      </div>
                      <span className="material-symbols-outlined text-gray-600 text-sm ml-auto shrink-0 group-hover:text-[#b5c4ff] transition-colors">
                        open_in_new
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* 5. The Squad ────────────────────────────────────────────── */}
            {project.squad.length > 0 && (
              <section className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">The Squad</h3>
                  <span className="text-xs text-gray-500 font-['Manrope']">{project.squad.length} members</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.squad.map(member => (
                    <Link
                      key={member.name}
                      to={`/profile/${member.id}`}
                      className="flex items-center gap-3 bg-[#1b1b20] border border-[#434653]/20 px-4 py-3 rounded-full hover:border-[#1946b0]/40 hover:bg-[#1b1b20] transition-all group"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-[#434653]/30"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white font-['Space_Grotesk'] leading-none group-hover:text-[#b5c4ff] transition-colors">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-gray-500 font-['Manrope'] mt-0.5">{member.role}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* ══ RIGHT SIDEBAR ═════════════════════════════════════════════ */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-6">

              {/* CTA Card */}
              <div className="bg-[#1b1b20] border border-[#434653]/25 rounded-2xl p-6 shadow-[0_24px_48px_rgba(0,0,0,0.4)] flex flex-col gap-4">
                <button
                  onClick={() => setApplied(a => !a)}
                  className={`w-full px-6 py-4 rounded-xl font-bold text-base font-['Space_Grotesk'] tracking-wide flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] ${
                    applied
                      ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-400'
                      : 'bg-[#1946b0] text-white hover:bg-[#1946b0]/90 hover:shadow-[0_0_24px_rgba(25,70,176,0.4)]'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl" style={applied ? { fontVariationSettings: "'FILL' 1" } : {}}>
                    {applied ? 'check_circle' : 'send'}
                  </span>
                  {applied ? 'Application Sent!' : 'Apply to Join'}
                </button>
                <button className="w-full bg-transparent border border-[#434653]/30 text-gray-300 rounded-xl px-6 py-3 font-['Manrope'] font-medium hover:bg-[#434653]/10 hover:border-[#434653]/60 transition-all duration-200 flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">chat</span>
                  Message the Lead
                </button>

                {/* Stats Row */}
                <div className="pt-4 border-t border-[#434653]/20 grid grid-cols-3 gap-2 text-center">
                  {[
                    { icon: 'visibility', value: project.stats.views, label: 'Views' },
                    { icon: 'bookmark', value: project.stats.saves, label: 'Saves' },
                    { icon: 'schedule', value: project.stats.started, label: 'Started' },
                  ].map(stat => (
                    <div key={stat.label} className="flex flex-col items-center gap-1">
                      <span className="material-symbols-outlined text-gray-600 text-[16px]">{stat.icon}</span>
                      <span className="text-white text-sm font-bold font-['Space_Grotesk']">{stat.value}</span>
                      <span className="text-[10px] text-gray-600 font-['Manrope'] uppercase tracking-wider">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Open Positions */}
              <div className="flex flex-col gap-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500 font-['Space_Grotesk'] px-1">
                  Open Positions
                </h3>
                {project.roles.map(role => (
                  <div
                    key={role.title}
                    className="bg-[#1b1b20] border border-[#434653]/20 rounded-xl p-5 hover:border-[#1946b0]/30 hover:bg-[#1f1f27] transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#b5c4ff] text-lg">{role.icon}</span>
                        <h4 className="font-bold text-white font-['Space_Grotesk'] text-sm group-hover:text-[#b5c4ff] transition-colors">
                          {role.title}
                        </h4>
                      </div>
                      <span className="bg-[#131318] text-gray-500 text-[10px] px-2 py-1 rounded font-['Manrope'] uppercase tracking-widest whitespace-nowrap">
                        {role.hours}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {role.skills.map(skill => (
                        <span key={skill} className="text-[11px] px-2 py-0.5 rounded-md bg-[#1946b0]/10 border border-[#1946b0]/20 text-[#b5c4ff] font-['Manrope']">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-['Manrope']">
                      <span className="material-symbols-outlined text-[14px] text-gray-600">redeem</span>
                      {role.perks}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="bg-[#1b1b20] border border-[#434653]/20 rounded-2xl p-5 flex flex-col gap-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500 font-['Space_Grotesk']">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span
                      key={tech}
                      className="text-[12px] font-semibold px-3 py-1.5 rounded-lg bg-[#1946b0]/8 border border-[#1946b0]/20 text-[#b5c4ff] font-['Manrope'] hover:bg-[#1946b0]/15 transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Back CTA */}
              <button
                onClick={() => navigate('/projects')}
                className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-white transition-colors py-2 font-['Manrope'] font-medium"
              >
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                Back to all projects
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
