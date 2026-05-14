import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';

const PublicProfile = () => {
  const navigate = useNavigate();
  const [following, setFollowing] = useState(false);
  const skills = ['React', 'Node.js', 'C++', 'Python', 'Gemini API'];
  const projects = [
    {
      title: 'Karuna',
      description: 'An AI-driven platform connecting volunteers with local community needs using real-time matching algorithms and geographic clustering.',
      tags: ['React', 'Node.js'],
      icon: 'code'
    },
    {
      title: 'VSearch',
      description: 'A hyper-fast, localized search utility built in C++ that indexes and retrieves files orders of magnitude faster than native OS solutions.',
      tags: ['C++', 'CMake'],
      icon: 'memory'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col gap-12">
      {/* Profile Header */}
      <section className="glass-card p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-8 z-10">
          <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-border/50 shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoFoaBTjJXS858MHbZ1EoKVubaTnRgbAZXyBW14-J9MMMw6Y36EPPzI3TyHY2vPR0PTh3Te5UuxqzyyIN2yACljytj_4JBq4PWZ5tgxuqgqgQQS9hmYaGlUI4B0Bu6YHx7HDyHwR5PFOSVx-n_Sz8iQy33W8mLHhsT1rvj27p0cfHHTdt9SJzD5H7IoXMg0yQu90vQeypGx18GQ5okA8-PhNHuFJJ0StRaMV-yTSgTi1j3slI7aKCMP4lGvTJ1urerDSK9Ob5GsevG" 
              alt="Anushka Srivastava" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 text-center md:text-left">
            <h1 className="text-4xl font-display font-bold">Anushka Srivastava</h1>
            <p className="text-gray-400 max-w-md">First-year B.Tech CSE student building AI-powered web applications.</p>
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              {[{ icon: 'code', url: 'https://github.com' }, { icon: 'link', url: '#' }, { icon: 'terminal', url: '#' }].map(({ icon, url }) => (
                <a key={icon} href={url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-surface/50 border border-border flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex gap-4 z-10 w-full md:w-auto">
          <button onClick={() => setFollowing(f => !f)} className={`flex-1 md:flex-none ${following ? 'btn-primary' : 'btn-secondary'}`}>{following ? 'Following' : 'Follow'}</button>
          <button onClick={() => navigate("/community")} className="flex-1 md:flex-none btn-primary">Message</button>
        </div>

        {/* Decorative Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Featured Projects */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <h2 className="text-2xl font-display font-bold">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map(project => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>

        {/* Right Column: Skills & Contributions */}
        <div className="lg:col-span-4 flex flex-col gap-12">
          {/* Skills */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 font-display">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map(skill => (
                <SkillTag key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* Contributions */}
          <div className="flex flex-col gap-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 font-display">Contributions</h2>
            <div className="glass-card p-6">
              {/* Simulated Heatmap */}
              <div className="grid grid-cols-12 gap-1.5 mb-4 opacity-60">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-full aspect-square rounded-sm ${
                      [5, 12, 18, 25, 30, 42].includes(i) ? 'bg-primary' : 
                      [2, 15, 22, 35].includes(i) ? 'bg-primary/60' : 
                      'bg-gray-800'
                    }`}
                  ></div>
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>Less</span>
                <div className="flex gap-1 items-center">
                  <div className="w-2 h-2 rounded-sm bg-gray-800"></div>
                  <div className="w-2 h-2 rounded-sm bg-primary/30"></div>
                  <div className="w-2 h-2 rounded-sm bg-primary/60"></div>
                  <div className="w-2 h-2 rounded-sm bg-primary"></div>
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
