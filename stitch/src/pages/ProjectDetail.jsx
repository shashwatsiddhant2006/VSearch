import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SkillTag from '../components/SkillTag';

const projectsData = {
  'neurallink-protocol': {
    title: 'NeuralLink Protocol',
    status: 'Building Phase',
    lead: {
      name: 'Elena Vance',
      role: 'Lead Architect',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsv6VOJMNXVX7szyrBjVwWiny24PiPI8G8kJffv2E7em6g7LMINYbFmZX7KtuRJEGnoYWvtCyf3hrIsiTp72rQczLNmxe8aPErwOEn7EEDsLqj7L4FNi_i7yg-4jlEdm5TTb28DuWj-XzJXWh6zCU_Mdk_XlIUGdiohs7UpAzd02blaQSyHgK6ZSTNWkFoU3sXFCx1g51M13Ct4PptnrOswjMluMkyF6NbIDbvbPIVT9d0p8Dvd_YOLN9Zt2nCzH61WLpB6mvPu9w'
    },
    mission: "We're officially opening the alpha phase for the NeuralLink bridge. The primary objective is to construct a decentralized, highly resilient infrastructure layer capable of executing cross-chain identity verification seamlessly. By leveraging advanced zero-knowledge proof architectures, we aim to eliminate centralized points of failure in global consensus networks.",
    problem: 'Current bridging solutions are vulnerable to multi-sig exploits and suffer from significant latency during identity resolution. The "Architectural Pulse" of legacy systems restricts interoperability, creating isolated silos rather than a unified digital ecosystem. We need a trustless layer that verifies identity without exposing the underlying data payload.',
    timeline: [
      { label: 'Ideation', done: true },
      { label: 'Designing', done: true },
      { label: 'Coding', active: true },
      { label: 'Launch', done: false }
    ],
    resources: [
      { name: 'Pitch Deck.pdf', subtitle: 'Last updated 2 days ago', icon: 'description' },
      { name: 'Prototype.fig', subtitle: 'Figma working file', icon: 'link' }
    ],
    squad: [
      { name: 'Marcus Thorne', role: 'Architect', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1cREH594pWagN6kdFC46bo9dKAcbwdXsXAZIvGNATmh3yFIjeWSIT5GaQoX0F74FmvXKYz_Jf8RgnRX9sQa1cmOWNnSUstrQjfO_ZY86KUntGEd9u4Q65k-c_gYiDO-ErdiLxZJh_SkQWENKy4eDNVDdvQgCsdnHS7SthytYvWy1HeTGnFSZhM7DXj4byoQnnrxGi7ori9YAF0tUG4du6joG0nWR0jqWjx6ycdRk6qXRqy-zo_a33vrvhpftc0QbYrg5dutUJYWs' },
      { name: 'Sarah Chen', role: 'Protocol Engineer', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAAO1-kAucdymS5MTiSPqBgMPIDTBWfBHK7mHPMaNOQ1wJHbV4qCjQ-aaPtbyPTQJP8Rkp3EUWFaZsx5z5DRCbSWDwr4Afag-aiVyUq5X9uwLrRtwcUxInSV6uQHgD4nIjUMi_QSyKVxgKajJ3M0ZYvkgAg8xvuDI3e5qs0Z1NB4gHJDSEGnPhOZ8v6vsddvF66mG-AwX2tva7AnN26nffRhVG-H8THZ2ldGkkspHBuOsUw26GCDx3U007Yx2eIjYxBQJQa6mPiyI' }
    ],
    roles: [
      { title: 'UI/UX Designer', hours: '5 hrs/week', skills: 'Figma, React, Design Systems', perks: 'Equity, Direct Mentorship' },
      { title: 'Backend Developer', hours: '10 hrs/week', skills: 'Rust, Node.js, Cryptography', perks: 'Token Allocation, Core Team' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Rust', 'Python', 'Zero-Knowledge Proofs'],
    stats: { views: 240, saves: 45, started: '2 weeks ago' }
  }
};

// Fallback project for unknown IDs
const fallbackProject = {
  title: 'NeuralNexus Core',
  status: 'Building Phase',
  lead: { name: 'Elena Vance', role: 'Lead Architect', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsv6VOJMNXVX7szyrBjVwWiny24PiPI8G8kJffv2E7em6g7LMINYbFmZX7KtuRJEGnoYWvtCyf3hrIsiTp72rQczLNmxe8aPErwOEn7EEDsLqj7L4FNi_i7yg-4jlEdm5TTb28DuWj-XzJXWh6zCU_Mdk_XlIUGdiohs7UpAzd02blaQSyHgK6ZSTNWkFoU3sXFCx1g51M13Ct4PptnrOswjMluMkyF6NbIDbvbPIVT9d0p8Dvd_YOLN9Zt2nCzH61WLpB6mvPu9w' },
  mission: 'An open-source distributed training engine for large scale transformer models using Rust and WASM.',
  problem: 'Existing training solutions lack the scalability and performance required for next-gen models.',
  timeline: [ { label: 'Ideation', done: true }, { label: 'Designing', done: true }, { label: 'Coding', active: true }, { label: 'Launch', done: false } ],
  resources: [ { name: 'README.md', subtitle: 'Project documentation', icon: 'description' } ],
  squad: [],
  roles: [ { title: 'Full Stack Developer', hours: '8 hrs/week', skills: 'React, Node.js, Rust', perks: 'Open Source Credit' } ],
  techStack: ['React', 'Rust', 'WASM'],
  stats: { views: 120, saves: 22, started: '1 month ago' }
};

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projectsData[projectId] || { ...fallbackProject, title: projectId?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Unknown Project' };

  // Calculate timeline progress
  const activeIndex = project.timeline.findIndex(t => t.active);
  const progressPercent = activeIndex >= 0 ? ((activeIndex) / (project.timeline.length - 1)) * 100 : 0;

  return (
    <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Core Narrative */}
        <div className="lg:col-span-8 flex flex-col gap-16">
          {/* Hero */}
          <section className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="bg-primary/10 border border-primary/20 text-primary px-3 py-1 rounded-md text-xs font-display tracking-widest uppercase shadow-[0_0_12px_rgba(25,70,176,0.15)]">
                {project.status}
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight">
              {project.title}
            </h1>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-surface border border-border">
                <img src={project.lead.avatar} alt={project.lead.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase tracking-wider">{project.lead.role}</span>
                <span className="text-sm font-medium">By {project.lead.name}</span>
              </div>
            </div>
          </section>

          {/* Mission & Problem */}
          <section className="glass-card p-8 lg:p-10 relative overflow-hidden group hover:border-primary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="relative z-10 flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-2xl font-bold flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">explore</span>
                  The Mission
                </h2>
                <p className="text-gray-400 leading-relaxed max-w-3xl">
                  {project.mission}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-xl font-bold">The Problem Statement</h3>
                <p className="text-gray-400 leading-relaxed max-w-3xl">
                  {project.problem}
                </p>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="flex flex-col gap-6">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gray-400">Project Trajectory</h3>
            <div className="relative flex items-center w-full">
              {/* Background track */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-800 z-0"></div>
              {/* Active progress */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-primary z-0 shadow-[0_0_8px_rgba(25,70,176,0.4)]" style={{ width: `${progressPercent}%` }}></div>
              {/* Nodes */}
              <div className="relative z-10 flex justify-between w-full">
                {project.timeline.map((step, i) => (
                  <div key={step.label} className="flex flex-col items-center gap-3">
                    {step.active ? (
                      <div className="w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center ring-4 ring-background shadow-[0_0_16px_rgba(181,196,255,0.5)]">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                      </div>
                    ) : (
                      <div className={`w-4 h-4 rounded-full ring-4 ring-background ${
                        step.done ? 'bg-primary shadow-[0_0_12px_rgba(25,70,176,0.3)]' : 'bg-gray-700'
                      }`}></div>
                    )}
                    <span className={`text-xs font-medium tracking-wide ${
                      step.active ? 'text-white font-bold' : step.done ? 'text-primary' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Assets & Resources */}
          <section className="flex flex-col gap-6">
            <h3 className="font-display text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-gray-500">folder_open</span>
              Assets & Resources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.resources.map(res => (
                <a key={res.name} href="#" className="flex items-center gap-4 glass-card p-5 hover:border-primary/30 group">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined">{res.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">{res.name}</h4>
                    <span className="text-xs text-gray-500">{res.subtitle}</span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Squad */}
          {project.squad.length > 0 && (
            <section className="flex flex-col gap-6">
              <h3 className="font-display text-xl font-bold">The Squad</h3>
              <div className="flex flex-wrap gap-4">
                {project.squad.map(member => (
                  <div key={member.name} className="flex items-center gap-3 glass-card px-5 py-3 rounded-full">
                    <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full object-cover" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium leading-none">{member.name}</span>
                      <span className="text-xs text-gray-500">{member.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Actions & Metadata */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 flex flex-col gap-8">
            {/* CTA Module */}
            <div className="glass-card p-6 shadow-[0_32px_64px_rgba(0,0,0,0.5)]">
              <div className="flex flex-col gap-4">
                <button className="w-full bg-primary text-white rounded-lg px-6 py-4 font-display font-bold text-lg hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-2 active:scale-95">
                  Apply to Join <span className="material-symbols-outlined text-xl">send</span>
                </button>
                <button className="w-full bg-transparent border border-border text-white rounded-lg px-6 py-3 font-medium hover:bg-surface hover:border-primary/30 transition-all duration-200">
                  Message the Lead
                </button>
              </div>
              <div className="mt-6 pt-6 border-t border-border flex justify-between items-center text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">visibility</span> {project.stats.views} Views
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">bookmark</span> {project.stats.saves} Saves
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">history</span> {project.stats.started}
                </span>
              </div>
            </div>

            {/* Open Roles */}
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gray-400 pl-1">Open Positions</h3>
              <div className="flex flex-col gap-3">
                {project.roles.map(role => (
                  <div key={role.title} className="glass-card p-5 hover:border-primary/30 cursor-pointer group transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-display font-bold group-hover:text-primary transition-colors">{role.title}</h4>
                      <span className="bg-surface text-gray-400 text-[10px] px-2 py-1 rounded uppercase tracking-widest">{role.hours}</span>
                    </div>
                    <div className="flex flex-col gap-2 mt-3 text-xs">
                      <div className="flex items-start gap-2 text-gray-400">
                        <span className="material-symbols-outlined text-[16px] mt-0.5 text-gray-600">build</span>
                        <span>Skills: {role.skills}</span>
                      </div>
                      <div className="flex items-start gap-2 text-gray-400">
                        <span className="material-symbols-outlined text-[16px] mt-0.5 text-gray-600">redeem</span>
                        <span>Perks: {role.perks}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-gray-400 pl-1">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span key={tech} className="bg-primary/10 border border-primary/20 text-accent px-3 py-1.5 rounded-md text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
