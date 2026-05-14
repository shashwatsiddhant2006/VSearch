import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';

const PrivateDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Live');
  const [skills, setSkills] = useState(['React', 'Node.js', 'C++', 'Python', 'Gemini API']);

  const projectsByTab = {
    'Live': [
      {
        title: 'Karuna',
        description: 'Full-stack disaster relief coordination platform.',
        tags: ['React', 'Node.js'],
        status: 'Live',
        icon: 'code'
      },
      {
        title: 'VSearch',
        description: 'Academic social platform for student-faculty collaboration.',
        tags: ['Next.js', 'Tailwind'],
        status: 'Live',
        icon: 'lock'
      }
    ],
    'Ongoing': [
      {
        title: 'VSEARCH Engine',
        description: 'Internal project orchestration tool for distributed teams.',
        tags: ['Rust', 'WASM'],
        status: 'Ongoing',
        icon: 'settings'
      }
    ],
    'Drafts': [
      {
        title: 'New Portfolio',
        description: 'Personal portfolio redesign with 3D elements.',
        tags: ['Three.js', 'React'],
        status: 'Draft',
        icon: 'drafts'
      }
    ]
  };

  const removeSkill = (name) => {
    setSkills(skills.filter(s => s !== name));
  };

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col gap-12">
      {/* Header */}
      <section className="glass-card p-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDKNhIsM4NIO9n9-5H3453o9T4h-esghhAWDRWla59Tv2KBmVLg-kPa_6iIy7TQJ7vbhF55Ab9F1X4aAf5oEVwojkAD3-r5kZpQlENU7n1VUre7VoQ9kgW8g-Nu5ZrP4qyQgwnslSsNhYoY1EejVnjMk-mzNnF17TSADSTYB9C4_8uPzV_0DWNC3TK7_amqDj6m2eebIa4tpGxQRZ6gUhqpNiuv3xSLRxZ8CUv-pZfbfrqozvmfYJPbC3LZvfbssgP5Yo7cyGAsRlp" 
            alt="User avatar" 
            className="w-24 h-24 rounded-full border border-border"
          />
          <div>
            <h1 className="text-3xl font-display font-bold">Anushka Srivastava</h1>
            <p className="text-gray-400 mt-2">First-year B.Tech CSE student building AI-powered web applications.</p>
          </div>
        </div>
        <button onClick={() => navigate("/onboarding/details")} className="btn-primary">Edit Profile</button>
      </section>

      {/* Analytics */}
      <section>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">USER SELF VIEW (PRIVATE)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 h-32 flex flex-col justify-between">
            <span className="text-gray-400 text-sm">Profile Views</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-display font-bold">1,204</span>
              <span className="text-green-500 text-sm font-bold">+12%</span>
            </div>
          </div>
          <div className="glass-card p-6 h-32 flex flex-col justify-between">
            <span className="text-gray-400 text-sm">Search Appearances</span>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-display font-bold">342</span>
              <span className="text-green-500 text-sm font-bold">+5%</span>
            </div>
          </div>
          <div className="glass-card h-32 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            <svg className="w-full h-16" preserveAspectRatio="none" viewBox="0 0 100 40">
              <path d="M0 30 Q 20 10, 40 20 T 80 10 L 100 5" fill="none" stroke="#1946b0" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Projects */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex gap-8 border-b border-border">
            {['Live', 'Ongoing', 'Drafts'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-semibold transition-all relative ${
                  activeTab === tab ? 'text-primary' : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6">
            {projectsByTab[activeTab].map(project => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>

        {/* Right: Skills & Contributions */}
        <div className="lg:col-span-5 flex flex-col gap-12">
          <div className="glass-card p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">SKILLS</h2>
              <span className="material-symbols-outlined text-primary text-xl cursor-pointer">edit</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map(skill => (
                <SkillTag key={skill} name={skill} editable onRemove={removeSkill} />
              ))}
              <button className="border border-dashed border-primary/50 text-primary px-4 py-1.5 rounded-full text-sm hover:bg-primary/5 transition-all">
                + Add Skill
              </button>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">CONTRIBUTIONS</h2>
            <div className="grid grid-cols-12 gap-1.5 mb-4">
              {Array.from({ length: 24 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`aspect-square rounded-sm ${
                    i % 5 === 0 ? 'bg-primary' : i % 3 === 0 ? 'bg-primary/40' : 'bg-surface-tint/10'
                  }`}
                ></div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-sm bg-surface-tint/10"></div>
                <div className="w-2 h-2 rounded-sm bg-primary/40"></div>
                <div className="w-2 h-2 rounded-sm bg-primary/70"></div>
                <div className="w-2 h-2 rounded-sm bg-primary"></div>
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivateDashboard;
