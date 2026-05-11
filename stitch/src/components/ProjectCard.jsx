import React from 'react';
import { Link } from 'react-router-dom';
import SkillTag from './SkillTag';

const ProjectCard = ({ title, description, tags = [], status = 'Live', icon = 'code', link }) => {
  const slug = link || `/projects/${title.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div className="glass-card p-6 flex flex-col justify-between min-h-[220px] hover:border-primary/50 group relative overflow-hidden">
      <div className="z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-display font-bold text-accent mb-1 flex items-center gap-2 group-hover:text-white transition-colors">
              {title}
              {status === 'Live' && <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Live"></span>}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
              {description}
            </p>
          </div>
          <span className="material-symbols-outlined text-gray-500 group-hover:text-primary transition-colors">
            {icon}
          </span>
        </div>
      </div>

      <div className="mt-auto z-10 flex justify-between items-end">
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="bg-primary/10 border border-primary/20 text-accent text-[10px] uppercase font-bold px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        <Link 
          to={slug}
          className="bg-primary text-white text-xs font-bold px-4 py-2 rounded hover:shadow-glow transition-all flex items-center gap-2"
        >
          Explore <span className="material-symbols-outlined text-sm">east</span>
        </Link>
      </div>
      
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>
    </div>
  );
};

export default ProjectCard;
