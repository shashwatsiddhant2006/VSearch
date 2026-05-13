import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';

/* ── All projects with category mapping ─────────────────────────────────── */
const ALL_PROJECTS = [
  {
    title: 'NeuralLink Protocol',
    description: 'A decentralized infrastructure for cross-chain identity verification using zero-knowledge proofs.',
    tags: ['Web3', 'ZKProofs', 'Rust'],
    icon: 'hub',
    category: 'Web3',
  },
  {
    title: 'NeuralNexus Core',
    description: 'An open-source distributed training engine for large scale transformer models using Rust and WASM.',
    tags: ['AI', 'ML', 'Rust'],
    icon: 'psychology',
    category: 'AI/ML',
  },
  {
    title: 'Vortex UI Framework',
    description: 'The definitive design system for high-performance dashboard interfaces with built-in accessibility.',
    tags: ['UI', 'Design', 'React'],
    icon: 'grid_view',
    category: 'Design Systems',
  },
  {
    title: 'EtherFlow Protocol',
    description: 'A decentralized liquidity layer for multi-chain assets with zero-knowledge proof verification.',
    tags: ['Web3', 'ZKProofs', 'DeFi'],
    icon: 'account_balance_wallet',
    category: 'Web3',
  },
  {
    title: 'Blaze DB',
    description: 'Ultra-fast key-value store optimized for modern SSD architectures and non-volatile memory.',
    tags: ['Database', 'Low-Level', 'C++'],
    icon: 'database',
    category: 'Backend/Rust',
  },
  {
    title: 'EcoSync Analytics',
    description: 'Real-time carbon tracking API for corporate infrastructure and supply chain management.',
    tags: ['Data', 'API', 'Node.js'],
    icon: 'eco',
    category: 'Data Science',
  },
  {
    title: 'Sentinel OS',
    description: 'A security-hardened microkernel for edge computing and critical IoT infrastructure.',
    tags: ['Security', 'IoT', 'C'],
    icon: 'shield',
    category: 'Backend/Rust',
  },
  {
    title: 'VortexCSS',
    description: 'A next-gen utility-first CSS framework with design token support and component primitives.',
    tags: ['CSS', 'Frontend', 'Design'],
    icon: 'palette',
    category: 'Frontend Dev',
  },
  {
    title: 'OpenChain Explorer',
    description: 'A real-time blockchain explorer and analytics dashboard for multi-chain DeFi protocols.',
    tags: ['Web3', 'React', 'Analytics'],
    icon: 'explore',
    category: 'Web3',
  },
  {
    title: 'PulseML',
    description: 'An ML model serving platform with auto-scaling, A/B testing, and drift detection built-in.',
    tags: ['AI', 'Python', 'Infrastructure'],
    icon: 'monitoring',
    category: 'AI/ML',
  },
];

const CATEGORIES = ['Frontend Dev', 'Backend/Rust', 'AI/ML', 'Web3', 'Design Systems', 'Data Science'];

/* ── Suggestion engine ───────────────────────────────────────────────────── */
const getSuggestions = (query, projects) => {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const seen = new Set();
  const results = [];
  projects.forEach(p => {
    if (p.title.toLowerCase().includes(q) && !seen.has(p.title)) {
      seen.add(p.title);
      results.push({ type: 'project', label: p.title, icon: 'folder_open' });
    }
    p.tags.forEach(tag => {
      if (tag.toLowerCase().includes(q) && !seen.has(tag)) {
        seen.add(tag);
        results.push({ type: 'tag', label: tag, icon: 'label' });
      }
    });
  });
  return results.slice(0, 6);
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeCategories, setActiveCategories] = useState(new Set());
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [appliedQuery, setAppliedQuery] = useState('');

  const suggestions = useMemo(() => getSuggestions(query, ALL_PROJECTS), [query]);

  const toggleCategory = (cat) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
  };

  const applySearch = (term) => {
    setAppliedQuery(term);
    setQuery(term);
    setShowSuggestions(false);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') applySearch(query);
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  const clearSearch = () => {
    setQuery('');
    setAppliedQuery('');
    setShowSuggestions(false);
  };

  const filteredProjects = useMemo(() => {
    const q = appliedQuery.toLowerCase().trim();
    return ALL_PROJECTS.filter(p => {
      const matchesCategory =
        activeCategories.size === 0 || activeCategories.has(p.category);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategories, appliedQuery]);

  const isFiltering = activeCategories.size > 0 || appliedQuery.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 py-12">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="flex flex-col items-center text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-8 max-w-3xl leading-tight">
          Join a Project
        </h1>

        {/* Search bar with suggestions dropdown */}
        <div className="relative w-full max-w-3xl group">
          <div className="absolute inset-0 bg-primary blur-3xl opacity-10 group-focus-within:opacity-20 transition-opacity pointer-events-none rounded-full" />
          <div className="relative flex items-center bg-surface border border-primary/20 rounded-full px-6 py-4 transition-all focus-within:ring-2 focus-within:ring-primary/20">
            <span className="material-symbols-outlined text-accent mr-4 shrink-0">search</span>
            <input
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setShowSuggestions(true); }}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              placeholder="Search by title, skill, or tag…"
              className="bg-transparent border-none focus:ring-0 text-white text-lg w-full placeholder:text-gray-500"
            />
            {query && (
              <button onClick={clearSearch} className="ml-2 text-gray-500 hover:text-white transition-colors shrink-0">
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
            <button
              onMouseDown={() => applySearch(query)}
              className="ml-4 shrink-0 bg-primary text-white text-sm font-semibold px-5 py-2 rounded-full hover:shadow-glow transition-all active:scale-95"
            >
              Search
            </button>
          </div>

          {/* Suggestion dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-surface border border-border rounded-2xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.6)] z-30">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 px-5 pt-4 pb-1 font-display">
                Suggestions
              </p>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onMouseDown={() => applySearch(s.label)}
                  className="w-full flex items-center gap-4 px-5 py-3 text-sm text-left hover:bg-primary/10 transition-colors group"
                >
                  <span className="material-symbols-outlined text-base text-gray-500 group-hover:text-primary transition-colors">
                    {s.icon}
                  </span>
                  <span className="text-white font-medium">{s.label}</span>
                  <span className="ml-auto text-[10px] uppercase tracking-wider text-gray-600 group-hover:text-primary/60">
                    {s.type}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {CATEGORIES.map(cat => {
            const isActive = activeCategories.has(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 border ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-glow'
                    : 'border-border text-gray-400 hover:text-white hover:border-primary/40 hover:bg-primary/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
          {isFiltering && (
            <button
              onClick={() => { setActiveCategories(new Set()); clearSearch(); }}
              className="px-4 py-2 rounded-full text-sm font-semibold border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">filter_alt_off</span>
              Clear
            </button>
          )}
        </div>
      </section>

      {/* ── Results ───────────────────────────────────────────────────────── */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2 block font-display">
              {isFiltering ? 'Filtered Results' : 'Curated for you'}
            </span>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">
              {isFiltering
                ? `${filteredProjects.length} Project${filteredProjects.length !== 1 ? 's' : ''} Found`
                : 'Recommended Projects'}
            </h2>
          </div>
          {!isFiltering && (
            <button
              onClick={() => navigate('/search')}
              className="text-sm font-semibold text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
            >
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="material-symbols-outlined text-6xl text-gray-700">search_off</span>
            <h3 className="font-display font-bold text-xl text-gray-400">No projects match your filters</h3>
            <p className="text-gray-600 text-sm max-w-sm">
              Try adjusting your search term or removing a category filter.
            </p>
            <button
              onClick={() => { setActiveCategories(new Set()); clearSearch(); }}
              className="btn-primary mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
