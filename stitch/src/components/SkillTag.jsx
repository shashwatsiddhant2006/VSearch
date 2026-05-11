import React from 'react';

const SkillTag = ({ name, onRemove, editable = false }) => {
  return (
    <span className="bg-surface border border-border text-white text-sm px-4 py-1.5 rounded-full flex items-center gap-2 group hover:border-primary/50 transition-colors">
      {name}
      {editable && onRemove && (
        <button 
          onClick={() => onRemove(name)}
          className="material-symbols-outlined text-sm text-gray-400 hover:text-red-500 transition-colors"
        >
          close
        </button>
      )}
    </span>
  );
};

export default SkillTag;
