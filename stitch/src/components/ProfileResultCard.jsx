import React from 'react';
import { Link } from 'react-router-dom';

const ProfileResultCard = ({ userId, name, headline, skills = [], avatar }) => {
  return (
    <Link
      to={`/profile/${userId}`}
      className="glass-card p-5 flex flex-row items-center gap-5 hover:border-primary/40 group transition-all duration-300 relative overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      {/* Avatar */}
      <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-border group-hover:border-primary/50 transition-colors duration-300">
        <img
          src={avatar}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-grow min-w-0 z-10">
        <h3 className="font-display font-bold text-lg text-white group-hover:text-accent transition-colors truncate">
          {name}
        </h3>
        <p className="text-sm text-gray-400 mb-3 truncate">{headline}</p>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span
              key={skill}
              className="bg-primary/10 border border-primary/20 text-accent text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wide"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="shrink-0 z-10">
        <span className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:shadow-glow transition-all duration-300 inline-block whitespace-nowrap">
          View Profile
        </span>
      </div>
    </Link>
  );
};

export default ProfileResultCard;
