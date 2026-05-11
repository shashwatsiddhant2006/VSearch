import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import ProfileResultCard from '../components/ProfileResultCard';

/* ─── Mock Data ─────────────────────────────────────────────────────────── */
const MOCK_PROJECTS = [
  {
    id: 'vsearch',
    title: 'VSearch',
    description:
      'Academic social platform for student-faculty collaboration built with Next.js and a real-time GraphQL backend.',
    tags: ['React', 'Node.js', 'GraphQL'],
    status: 'Live',
    icon: 'school',
  },
  {
    id: 'karuna',
    title: 'Karuna',
    description:
      'Full-stack disaster relief coordination platform connecting volunteers with local community needs in real time.',
    tags: ['React', 'Node.js', 'Maps API'],
    status: 'Live',
    icon: 'favorite',
  },
  {
    id: 'neurallink-protocol',
    title: 'NeuralLink Protocol',
    description:
      'Decentralized cross-chain identity verification layer using zero-knowledge proofs and trustless architecture.',
    tags: ['Rust', 'ZK Proofs', 'Web3'],
    status: 'Ongoing',
    icon: 'hub',
  },
  {
    id: 'blaze-db',
    title: 'Blaze DB',
    description:
      'Ultra-fast key-value store optimised for modern SSD architectures and non-volatile memory systems.',
    tags: ['C++', 'Database', 'Systems'],
    status: 'Ongoing',
    icon: 'database',
  },
];

const MOCK_PROFILES = [
  {
    userId: 'anushka',
    name: 'Anushka Srivastava',
    headline: 'Full Stack Developer | B.Tech CSE',
    skills: ['React', 'Node.js', 'Gemini API'],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCoFoaBTjJXS858MHbZ1EoKVubaTnRgbAZXyBW14-J9MMMw6Y36EPPzI3TyHY2vPR0PTh3Te5UuxqzyyIN2yACljytj_4JBq4PWZ5tgxuqgqgQQS9hmYaGlUI4B0Bu6YHx7HDyHwR5PFOSVx-n_Sz8iQy33W8mLHhsT1rvj27p0cfHHTdt9SJzD5H7IoXMg0yQu90vQeypGx18GQ5okA8-PhNHuFJJ0StRaMV-yTSgTi1j3slI7aKCMP4lGvTJ1urerDSK9Ob5GsevG',
  },
  {
    userId: 'marcus-thorne',
    name: 'Marcus Thorne',
    headline: 'Systems Architect | Rust & WASM Engineer',
    skills: ['Rust', 'C++', 'WASM'],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB1cREH594pWagN6kdFC46bo9dKAcbwdXsXAZIvGNATmh3yFIjeWSIT5GaQoX0F74FmvXKYz_Jf8RgnRX9sQa1cmOWNnSUstrQjfO_ZY86KUntGEd9u4Q65k-c_gYiDO-ErdiLxZJh_SkQWENKy4eDNVDdvQgCsdnHS7SthytYvWy1HeTGnFSZhM7DXj4byoQnnrxGi7ori9YAF0tUG4du6joG0nWR0jqWjx6ycdRk6qXRqy-zo_a33vrvhpftc0QbYrg5dutUJYWs',
  },
  {
    userId: 'sarah-chen',
    name: 'Sarah Chen',
    headline: 'Protocol Engineer | Cryptography & Web3',
    skills: ['Node.js', 'Cryptography', 'Solidity'],
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAAO1-kAucdymS5MTiSPqBgMPIDTBWfBHK7mHPMaNOQ1wJHbV4qCjQ-aaPtbyPTQJP8Rkp3EUWFaZsx5z5DRCbSWDwr4Afag-aiVyUq5X9uwLrRtwcUxInSV6uQHgD4nIjUMi_QSyKVxgKajJ3M0ZYvkgAg8xvuDI3e5qs0Z1NB4gHJDSEGnPhOZ8v6vsddvF66mG-AwX2tva7AnN26nffRhVG-H8THZ2ldGkkspHBuOsUw26GCDx3U007Yx2eIjYxBQJQa6mPiyI',
  },
];

/* ─── Tab config ─────────────────────────────────────────────────────────── */
const TABS = ['All Results', 'Projects', 'People'];

/* ─── Page ───────────────────────────────────────────────────────────────── */
const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || 'React Backend');
  const [activeTab, setActiveTab] = useState('All Results');

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  const totalCount = MOCK_PROJECTS.length + MOCK_PROFILES.length;

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 py-12 flex flex-col gap-10">

      {/* ── Search Header ──────────────────────────────────────────────── */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-display font-bold text-primary uppercase tracking-widest">
            Search Results
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter text-white">
            "{searchParams.get('q') || 'React Backend'}"
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {totalCount} results found · Projects &amp; People
          </p>
        </div>

        {/* Search input */}
        <form onSubmit={handleSearch} className="relative w-full max-w-3xl group">
          <div className="absolute inset-0 bg-primary blur-3xl opacity-10 group-focus-within:opacity-20 transition-opacity pointer-events-none rounded-full"></div>
          <div className="relative flex items-center bg-surface border border-primary/20 rounded-full px-6 py-4 transition-all focus-within:ring-2 focus-within:ring-primary/30">
            <span className="material-symbols-outlined text-accent mr-4 shrink-0">search</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, people, or skills..."
              className="bg-transparent border-none focus:ring-0 text-white text-base w-full placeholder:text-gray-500"
            />
            <button
              type="submit"
              className="ml-4 shrink-0 bg-primary text-white text-sm font-semibold px-5 py-2 rounded-full hover:shadow-glow transition-all active:scale-95"
            >
              Search
            </button>
          </div>
        </form>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-border">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-3 text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab}
              {tab === 'Projects' && (
                <span className="ml-2 text-[10px] bg-surface text-gray-400 px-1.5 py-0.5 rounded-full border border-border">
                  {MOCK_PROJECTS.length}
                </span>
              )}
              {tab === 'People' && (
                <span className="ml-2 text-[10px] bg-surface text-gray-400 px-1.5 py-0.5 rounded-full border border-border">
                  {MOCK_PROFILES.length}
                </span>
              )}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full shadow-glow"></div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ── Results Feed ────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-12">

        {/* Projects section */}
        {(activeTab === 'All Results' || activeTab === 'Projects') && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">folder_open</span>
                Projects
                <span className="text-xs text-gray-500 font-normal">({MOCK_PROJECTS.length})</span>
              </h2>
              {activeTab === 'All Results' && (
                <button
                  onClick={() => setActiveTab('Projects')}
                  className="text-xs text-primary hover:text-accent transition-colors flex items-center gap-1"
                >
                  View all <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  status={project.status}
                  icon={project.icon}
                  link={`/projects/${project.id}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Divider between sections in All Results */}
        {activeTab === 'All Results' && (
          <div className="h-px bg-border/50"></div>
        )}

        {/* People section */}
        {(activeTab === 'All Results' || activeTab === 'People') && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">group</span>
                People
                <span className="text-xs text-gray-500 font-normal">({MOCK_PROFILES.length})</span>
              </h2>
              {activeTab === 'All Results' && (
                <button
                  onClick={() => setActiveTab('People')}
                  className="text-xs text-primary hover:text-accent transition-colors flex items-center gap-1"
                >
                  View all <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {MOCK_PROFILES.map((profile) => (
                <ProfileResultCard key={profile.userId} {...profile} />
              ))}
            </div>
          </div>
        )}

      </section>
    </div>
  );
};

export default SearchResults;
