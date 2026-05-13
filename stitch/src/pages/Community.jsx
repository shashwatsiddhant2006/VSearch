import React, { useState } from 'react';

/* ─── Mock Data ──────────────────────────────────────────────────────────── */
const MOCK_POSTS = [
  {
    id: 1,
    user: { name: 'Priya Mehta', avatar: 'https://i.pravatar.cc/150?img=47', time: '2 hours ago' },
    category: 'Tech Help',
    categoryColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    title: 'Arduino Uno not reading sensor values — getting all zeros',
    body: "Hey everyone, I'm working on my IoT project and my DHT11 humidity sensor keeps returning 0. I've double-checked the wiring and the library is installed. Anyone faced this issue before?",
    upvotes: 24,
    comments: 8,
    upvoted: false,
  },
  {
    id: 2,
    user: { name: 'Arnav Semwal', avatar: 'https://i.pravatar.cc/150?img=12', time: '5 hours ago' },
    category: 'Hackathons',
    categoryColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    title: '🚀 HackVIT 2024 — Registrations are now open!',
    body: 'Super excited to announce that HackVIT 2024 registrations are live! 36 hours, ₹3L prize pool, tracks in AI, Web3, and Sustainability. Form teams of 2-4 and register before June 30.',
    upvotes: 112,
    comments: 34,
    upvoted: false,
  },
  {
    id: 3,
    user: { name: 'Sneha Rao', avatar: 'https://i.pravatar.cc/150?img=5', time: '1 day ago' },
    category: 'Academics',
    categoryColor: 'bg-green-500/10 text-green-400 border-green-500/20',
    title: 'Best resources for CAT-1 Data Structures prep?',
    body: "CAT-1 is in two weeks and I'm really struggling with graph algorithms — specifically Dijkstra and Bellman-Ford. Anyone have good YouTube playlists or notes they can share?",
    upvotes: 47,
    comments: 19,
    upvoted: false,
  },
  {
    id: 4,
    user: { name: 'Marcus Thorne', avatar: 'https://i.pravatar.cc/150?img=33', time: '2 days ago' },
    category: 'General',
    categoryColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    title: 'Web3 Meetup this Saturday at the Innovation Lab — who\'s coming?',
    body: "We're hosting an informal Web3 & DeFi meetup this Saturday at 3 PM in the Innovation Lab, Block C. Guest speaker from a Polygon startup. Free pizza. Drop a comment if you're coming so we can plan seating!",
    upvotes: 61,
    comments: 27,
    upvoted: false,
  },
];

const TRENDING_TAGS = [
  '#react', '#cat1-prep', '#web3-meetup', '#arduino', '#hackathon',
  '#python', '#open-source', '#internship', '#ai-ml', '#dsa',
];

const TOP_CONTRIBUTORS = [
  { name: 'Arnav Semwal', avatar: 'https://i.pravatar.cc/150?img=12', points: 142, following: false },
  { name: 'Priya Mehta', avatar: 'https://i.pravatar.cc/150?img=47', points: 98, following: false },
  { name: 'Rohan Verma', avatar: 'https://i.pravatar.cc/150?img=68', points: 76, following: false },
  { name: 'Elena Vance', avatar: 'https://i.pravatar.cc/150?img=5', points: 54, following: false },
];

/* ─── DiscussionCard Component ───────────────────────────────────────────── */
const DiscussionCard = ({ post, onUpvote, onDownvote }) => {
  return (
    <article className="bg-[#1b1b20] border border-[#434653]/25 rounded-xl p-6 flex flex-col gap-4 hover:border-[#434653]/50 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="w-9 h-9 rounded-full object-cover ring-1 ring-[#434653]/40"
          />
          <div>
            <span className="text-sm font-semibold text-white font-['Space_Grotesk']">{post.user.name}</span>
            <p className="text-[11px] text-gray-500 font-['Manrope']">{post.user.time}</p>
          </div>
        </div>
        <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border font-['Manrope'] ${post.categoryColor}`}>
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-bold text-white font-['Space_Grotesk'] leading-snug group-hover:text-[#b5c4ff] transition-colors duration-200">
          {post.title}
        </h3>
        <p className="text-sm text-gray-400 font-['Manrope'] leading-relaxed line-clamp-2">
          {post.body}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-5 pt-2 border-t border-[#434653]/20">
        {/* Upvote */}
        <button
          onClick={() => onUpvote(post.id)}
          className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${
            post.upvoted ? 'text-[#b5c4ff]' : 'text-gray-500 hover:text-[#b5c4ff]'
          }`}
        >
          <span className={`material-symbols-outlined text-[18px] ${post.upvoted ? 'text-[#1946b0]' : ''}`}
            style={post.upvoted ? { fontVariationSettings: "'FILL' 1" } : {}}>
            arrow_upward
          </span>
          <span className={post.upvoted ? 'text-[#b5c4ff]' : ''}>{post.upvotes}</span>
        </button>

        {/* Downvote */}
        <button
          onClick={() => onDownvote(post.id)}
          className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-red-400 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
        </button>

        {/* Comments */}
        <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-[#b5c4ff] transition-colors ml-1">
          <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
          <span>{post.comments}</span>
        </button>

        {/* Share */}
        <button className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-[#b5c4ff] transition-colors ml-auto">
          <span className="material-symbols-outlined text-[18px]">share</span>
          <span className="font-['Manrope'] text-xs">Share</span>
        </button>
      </div>
    </article>
  );
};

/* ─── Community Page ─────────────────────────────────────────────────────── */
const Community = () => {
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [activeTab, setActiveTab] = useState('Latest');
  const [postInput, setPostInput] = useState('');
  const [contributors, setContributors] = useState(TOP_CONTRIBUTORS);

  const tabs = ['Latest', 'Trending', 'Unanswered'];

  const handleUpvote = (id) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, upvoted: !p.upvoted, upvotes: p.upvoted ? p.upvotes - 1 : p.upvotes + 1 }
          : p
      )
    );
  };

  const handleDownvote = (id) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, upvotes: Math.max(0, p.upvotes - 1), upvoted: false } : p
      )
    );
  };

  const handleFollow = (idx) => {
    setContributors(prev =>
      prev.map((c, i) => i === idx ? { ...c, following: !c.following } : c)
    );
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (activeTab === 'Trending') return b.upvotes - a.upvotes;
    if (activeTab === 'Unanswered') return a.comments - b.comments;
    return b.id - a.id;
  });

  return (
    <div className="min-h-screen bg-[#131318]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">

        {/* ── Page Header ──────────────────────────────────────────────── */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight font-['Space_Grotesk'] leading-tight">
            Community Hub
          </h1>
          <p className="text-gray-400 mt-2 text-base font-['Manrope']">
            Ask questions, share resources, and connect with the campus.
          </p>
        </div>

        {/* ── Two-Column Grid ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-8 items-start">

          {/* ── LEFT FEED COLUMN ─────────────────────────────────────── */}
          <div className="flex flex-col gap-6 min-w-0">

            {/* Create Post Module */}
            <div className="bg-[#1b1b20] border border-[#434653]/25 rounded-xl p-4 flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="You"
                className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#434653]/40"
              />
              <input
                type="text"
                value={postInput}
                onChange={e => setPostInput(e.target.value)}
                placeholder="Start a discussion or ask for help..."
                className="flex-1 bg-[#131318] border border-[#434653]/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-600 font-['Manrope'] focus:outline-none focus:ring-1 focus:ring-[#1946b0]/50 transition-all"
              />
              <button className="shrink-0 bg-[#1946b0] hover:bg-[#1946b0]/90 active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-lg font-['Space_Grotesk'] tracking-wide transition-all shadow-[0_0_16px_rgba(25,70,176,0.25)] hover:shadow-[0_0_24px_rgba(25,70,176,0.4)]">
                Post
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 border-b border-[#434653]/20 pb-0">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-2.5 text-sm font-semibold font-['Space_Grotesk'] tracking-wide transition-colors ${
                    activeTab === tab ? 'text-[#b5c4ff]' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1946b0] rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Discussion Cards */}
            <div className="flex flex-col gap-4">
              {sortedPosts.map(post => (
                <DiscussionCard
                  key={post.id}
                  post={post}
                  onUpvote={handleUpvote}
                  onDownvote={handleDownvote}
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT SIDEBAR ─────────────────────────────────────────── */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24">

            {/* Trending Tags */}
            <div className="bg-[#1b1b20] border border-[#434653]/25 rounded-xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#1946b0] text-xl">trending_up</span>
                <h2 className="text-sm font-bold text-white uppercase tracking-widest font-['Space_Grotesk']">
                  Trending Tags
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TAGS.map(tag => (
                  <button
                    key={tag}
                    className="text-[12px] font-semibold font-['Manrope'] text-gray-400 bg-[#131318] border border-[#434653]/20 px-3 py-1.5 rounded-full hover:text-[#b5c4ff] hover:border-[#1946b0]/40 hover:shadow-[0_0_10px_rgba(25,70,176,0.2)] transition-all duration-200"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Top Contributors */}
            <div className="bg-[#1b1b20] border border-[#434653]/25 rounded-xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#1946b0] text-xl">workspace_premium</span>
                <h2 className="text-sm font-bold text-white uppercase tracking-widest font-['Space_Grotesk']">
                  Campus Leaders
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                {contributors.map((user, idx) => (
                  <div key={user.name} className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover ring-1 ring-[#434653]/30"
                      />
                      {idx === 0 && (
                        <div className="absolute -top-1 -right-1 text-xs">🥇</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white font-['Space_Grotesk'] truncate">{user.name}</p>
                      <p className="text-[11px] text-gray-500 font-['Manrope']">
                        🔥 {user.points} points
                      </p>
                    </div>
                    <button
                      onClick={() => handleFollow(idx)}
                      className={`text-[11px] font-bold font-['Space_Grotesk'] tracking-wide px-3 py-1 rounded-full border transition-all shrink-0 ${
                        user.following
                          ? 'border-[#1946b0]/50 text-[#b5c4ff] bg-[#1946b0]/10'
                          : 'border-[#434653]/30 text-gray-400 hover:border-[#1946b0]/40 hover:text-[#b5c4ff]'
                      }`}
                    >
                      {user.following ? 'Following' : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events Teaser */}
            <div className="bg-[#1b1b20] border border-[#1946b0]/20 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1946b0]/5 to-transparent pointer-events-none" />
              <div className="relative flex items-center gap-2">
                <span className="material-symbols-outlined text-[#b5c4ff] text-xl">event</span>
                <h2 className="text-sm font-bold text-white uppercase tracking-widest font-['Space_Grotesk']">
                  Upcoming
                </h2>
              </div>
              <div className="relative flex flex-col gap-3">
                {[
                  { label: 'HackVIT 2024', date: 'Jun 28–29', tag: 'Hackathon' },
                  { label: 'Web3 Meetup', date: 'May 18, 3PM', tag: 'Event' },
                  { label: 'Resume Workshop', date: 'May 21, 5PM', tag: 'Career' },
                ].map(ev => (
                  <div key={ev.label} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1946b0] shrink-0 shadow-[0_0_6px_rgba(25,70,176,0.6)]" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white font-['Space_Grotesk'] truncate">{ev.label}</p>
                      <p className="text-[11px] text-gray-500 font-['Manrope']">{ev.date}</p>
                    </div>
                    <span className="text-[10px] font-bold text-[#b5c4ff] bg-[#1946b0]/10 border border-[#1946b0]/20 px-2 py-0.5 rounded-full font-['Manrope']">
                      {ev.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
};

export default Community;
