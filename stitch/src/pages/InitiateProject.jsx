import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

/* ── Reusable Tag Input ─────────────────────────────────────────── */
const TagInput = ({ tags, setTags, placeholder }) => {
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef(null);

  const addTag = () => {
    const v = inputVal.trim();
    if (v && !tags.includes(v)) setTags([...tags, v]);
    setInputVal('');
  };

  const removeTag = (t) => setTags(tags.filter((x) => x !== t));

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addTag(); }
    if (e.key === 'Backspace' && !inputVal && tags.length) removeTag(tags[tags.length - 1]);
  };

  return (
    <div
      className="flex flex-wrap gap-2 p-3 rounded-xl border border-[#434653]/50 bg-[#0a0a0a] min-h-[48px] cursor-text focus-within:ring-2 focus-within:ring-[#1946b0] focus-within:border-[#1946b0] transition-all"
      onClick={() => inputRef.current?.focus()}
    >
      {tags.map((t) => (
        <span key={t} className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#1946b0]/20 border border-[#1946b0]/40 text-[#6b8ee8] text-sm font-medium font-[Manrope]">
          {t}
          <button type="button" onClick={() => removeTag(t)} className="ml-1 text-[#6b8ee8] hover:text-white transition-colors leading-none">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>close</span>
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={addTag}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-white text-sm font-[Manrope] placeholder:text-gray-600"
      />
    </div>
  );
};

/* ── Toggle Switch ──────────────────────────────────────────────── */
const Toggle = ({ enabled, setEnabled, labelOn, labelOff }) => (
  <div className="flex items-center gap-4">
    <span className={`text-sm font-[Manrope] transition-colors ${!enabled ? 'text-white' : 'text-gray-500'}`}>{labelOff}</span>
    <button
      type="button"
      onClick={() => setEnabled(!enabled)}
      className={`relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1946b0] focus:ring-offset-2 focus:ring-offset-[#1b1b20] ${enabled ? 'bg-[#1946b0]' : 'bg-[#434653]/60'}`}
    >
      <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${enabled ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
    <span className={`text-sm font-[Manrope] transition-colors ${enabled ? 'text-white' : 'text-gray-500'}`}>{labelOn}</span>
  </div>
);

/* ── Section Card ───────────────────────────────────────────────── */
const Card = ({ title, icon, children }) => (
  <div className="bg-[#111115] border border-[#434653]/30 rounded-2xl p-6 md:p-8 space-y-6">
    <div className="flex items-center gap-3 mb-2">
      <span className="material-symbols-outlined text-[#1946b0]" style={{ fontSize: '22px' }}>{icon}</span>
      <h2 className="text-lg font-bold text-white font-[Space_Grotesk] tracking-tight">{title}</h2>
    </div>
    {children}
  </div>
);

/* ── Field Label ────────────────────────────────────────────────── */
const Label = ({ children, optional }) => (
  <label className="block text-sm font-semibold text-gray-300 font-[Space_Grotesk] mb-1.5">
    {children}
    {optional && <span className="ml-2 text-xs text-gray-600 font-normal font-[Manrope]">optional</span>}
  </label>
);

/* ── Input styles ───────────────────────────────────────────────── */
const inputCls = "w-full bg-[#0a0a0a] border border-[#434653]/50 rounded-xl px-4 py-3 text-white text-sm font-[Manrope] placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#1946b0] focus:border-[#1946b0] transition-all";
const selectCls = inputCls + " appearance-none cursor-pointer";

/* ── Main Component ─────────────────────────────────────────────── */
const InitiateProject = () => {
  const navigate = useNavigate();

  /* Core Identity */
  const [coverPreview, setCoverPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState('');

  /* Discoverability */
  const [domainTags, setDomainTags] = useState([]);
  const [techStack, setTechStack] = useState([]);
  const [difficulty, setDifficulty] = useState('Intermediate');

  /* Team */
  const [currentMembers, setCurrentMembers] = useState(1);
  const [maxCapacity, setMaxCapacity] = useState(5);
  const [rolesNeeded, setRolesNeeded] = useState([]);
  const [commitment, setCommitment] = useState('');
  const [applicationRequired, setApplicationRequired] = useState(false);

  /* Academic */
  const [department, setDepartment] = useState('');
  const [mentor, setMentor] = useState('');
  const [status, setStatus] = useState('Ideation');
  const [github, setGithub] = useState('');
  const [demo, setDemo] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  /* Cover image handlers */
  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setCoverPreview(URL.createObjectURL(file));
  };
  const onDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); };

  const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];
  
  const COMMITMENT_OPTIONS = [
    { val: '< 5 hours/week', label: '< 5 hours/week (Light Contribution)' },
    { val: '5 - 15 hours/week', label: '5 - 15 hours/week (Part-Time Contribution)' },
    { val: '15 - 30 hours/week', label: '15 - 30 hours/week (Core Contributor)' },
    { val: '30+ hours/week', label: '30+ hours/week (Full-Time Commitment)' }
  ];

  const STATUS_NODES = ['Ideation', 'Active', 'Completed', 'On Hold'];
  const getProgressWidth = () => {
    const idx = STATUS_NODES.indexOf(status);
    if (idx === -1 || idx === 0) return '15%';
    if (idx === 1) return '50%';
    if (idx === 2) return '85%';
    return '100%';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-32">
      {/* Global Header integration can be assumed handled by layout but included as spacing context */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 space-y-12">

        {/* ── Page Header ────────────────────────────────────────── */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#1946b0] font-[Space_Grotesk] mb-3">New Project</p>
          <h1 className="text-5xl md:text-6xl font-black text-white font-[Space_Grotesk] tracking-tighter leading-tight mb-4">
            Initiate a Project
          </h1>
          <p className="text-gray-400 font-[Manrope] text-lg max-w-xl mx-auto">
            Define your vision, set your stack, and find the perfect squad.
          </p>
        </div>

        {/* ── Card 1: Core Identity ───────────────────────────────── */}
        <Card title="Core Identity" icon="fingerprint">

          {/* Cover Image Drop Zone */}
          <div>
            <Label>Cover Image</Label>
            <div
              className={`relative flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden
                ${dragOver ? 'border-[#1946b0] bg-[#1946b0]/10' : 'border-[#434653]/60 hover:border-[#1946b0]/60 hover:bg-[#1946b0]/5'}
                ${coverPreview ? 'h-48' : 'h-36'}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => fileRef.current?.click()}
            >
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
              {coverPreview ? (
                <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-500 select-none">
                  <span className="material-symbols-outlined text-4xl text-[#1946b0]/60">cloud_upload</span>
                  <p className="text-sm font-[Manrope]">Drag & drop or <span className="text-[#1946b0] font-semibold">browse</span></p>
                  <p className="text-xs text-gray-700">PNG, JPG, WEBP — recommended 1280×480</p>
                </div>
              )}
              {coverPreview && (
                <button type="button" onClick={(e) => { e.stopPropagation(); setCoverPreview(null); }}
                  className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1 transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>close</span>
                </button>
              )}
            </div>
          </div>

          {/* Project Title */}
          <div>
            <Label>Project Title</Label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. NeuralNexus Core" className={inputCls} />
          </div>

          {/* Tagline */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-sm font-semibold text-gray-300 font-[Space_Grotesk]">Tagline</label>
              <span className="text-gray-600 text-xs font-normal font-[Manrope]">{tagline.length}/60</span>
            </div>
            <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value.slice(0, 60))}
              placeholder="One punchy line that sells your project." className={inputCls} />
          </div>

          {/* Description */}
          <div>
            <Label>Full Description</Label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem you're solving, your approach, and what makes this project exciting…"
              rows={5} className={inputCls + " resize-none leading-relaxed"} />
          </div>

          {/* Project Type */}
          <div>
            <Label>Project Type</Label>
            <div className="relative">
              <select value={projectType} onChange={(e) => setProjectType(e.target.value)} className={selectCls}>
                <option value="" disabled>Select a type…</option>
                {['Research', 'Hackathon', 'Open Source', 'Startup Idea', 'Course Project'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" style={{ fontSize: '18px' }}>expand_more</span>
            </div>
          </div>
        </Card>

        {/* ── Card 2: Discoverability ─────────────────────────────── */}
        <Card title="Discoverability" icon="manage_search">

          {/* Domain Tags */}
          <div>
            <Label>Domain Tags</Label>
            <TagInput tags={domainTags} setTags={setDomainTags} placeholder="Type a domain and press Enter… (e.g. AI/ML, Web3)" />
          </div>

          {/* Tech Stack */}
          <div>
            <Label>Tech Stack</Label>
            <TagInput tags={techStack} setTags={setTechStack} placeholder="Type a tool and press Enter… (e.g. React, Rust)" />
          </div>

          {/* Difficulty Level */}
          <div>
            <Label>Difficulty Level</Label>
            <div className="flex rounded-xl overflow-hidden border border-[#434653]/50 w-fit">
              {DIFFICULTIES.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`px-6 py-2.5 text-sm font-semibold font-[Space_Grotesk] transition-all
                    ${i > 0 ? 'border-l border-[#434653]/50' : ''}
                    ${difficulty === d
                      ? 'bg-[#1946b0] text-white shadow-[inset_0_0_12px_rgba(25,70,176,0.4)]'
                      : 'bg-[#131318] text-gray-400 hover:text-white hover:bg-[#1946b0]/10'
                    }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* ── Card 3: Team & Collaboration ────────────────────────── */}
        <Card title="Team & Collaboration" icon="groups">

          {/* Team Size */}
          <div>
            <Label>Team Size</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 font-[Manrope] mb-1.5">Current Members</p>
                <input type="number" min={1} value={currentMembers}
                  onChange={(e) => setCurrentMembers(Math.max(1, +e.target.value))}
                  className={inputCls} />
              </div>
              <div>
                <p className="text-xs text-gray-600 font-[Manrope] mb-1.5">Max Capacity</p>
                <input type="number" min={1} value={maxCapacity}
                  onChange={(e) => setMaxCapacity(Math.max(1, +e.target.value))}
                  className={inputCls} />
              </div>
            </div>
          </div>

          {/* Roles Needed */}
          <div>
            <Label>Roles Needed</Label>
            <TagInput tags={rolesNeeded} setTags={setRolesNeeded} placeholder="Type a role and press Enter… (e.g. ML Engineer)" />
          </div>

          {/* Commitment Level */}
          <div>
            <Label>Commitment Level</Label>
            <div className="relative">
              <select value={commitment} onChange={(e) => setCommitment(e.target.value)} className={selectCls}>
                <option value="" disabled>Select commitment…</option>
                {COMMITMENT_OPTIONS.map((c) => (
                  <option key={c.val} value={c.val}>{c.label}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" style={{ fontSize: '18px' }}>expand_more</span>
            </div>
          </div>

          {/* Application Required */}
          <div>
            <Label>Application Mode</Label>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-[#434653]/30">
              <span className="material-symbols-outlined text-gray-500" style={{ fontSize: '20px' }}>
                {applicationRequired ? 'assignment' : 'meeting_room'}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white font-[Space_Grotesk]">
                  {applicationRequired ? 'Apply First' : 'Open to Join'}
                </p>
                <p className="text-xs text-gray-500 font-[Manrope] mt-0.5">
                  {applicationRequired ? 'Applicants submit a request before joining.' : 'Anyone can join immediately.'}
                </p>
              </div>
              <Toggle
                enabled={applicationRequired}
                setEnabled={setApplicationRequired}
                labelOff="Open"
                labelOn="Apply"
              />
            </div>
          </div>
        </Card>

        {/* ── Card 4: Academic Context & Status ───────────────────── */}
        <Card title="Academic Context & Status" icon="school">

          {/* Institution (disabled) */}
          <div>
            <Label>Institution</Label>
            <input type="text" defaultValue="VIT Chennai" disabled
              className={inputCls + " opacity-40 cursor-not-allowed"} />
          </div>

          {/* Department */}
          <div>
            <Label>Department / Branch</Label>
            <div className="relative">
              <select value={department} onChange={(e) => setDepartment(e.target.value)} className={selectCls}>
                <option value="" disabled>Select department…</option>
                {['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'IT', 'Biotech', 'Chemical'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" style={{ fontSize: '18px' }}>expand_more</span>
            </div>
          </div>

          {/* Faculty Mentor */}
          <div>
            <Label optional>Faculty Mentor</Label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" style={{ fontSize: '18px' }}>person_search</span>
              <input type="text" value={mentor} onChange={(e) => setMentor(e.target.value)}
                placeholder="Search faculty by name…"
                className={inputCls + " pl-10"} />
            </div>
          </div>

          {/* Project Trajectory Timeline */}
          <div className="space-y-4 pt-2 pb-6">
            <Label>Project Trajectory</Label>
            <div className="relative flex items-center justify-between w-full px-4">
              {/* Connecting Line */}
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-0.5 bg-[#434653]/40 z-0"></div>
              <div 
                className="absolute left-4 top-1/2 -translate-y-1/2 h-0.5 bg-[#1946b0] z-0 shadow-[0_0_8px_rgba(25,70,176,0.6)] transition-all duration-500"
                style={{ width: getProgressWidth() }}
              ></div>
              
              {/* Nodes */}
              {STATUS_NODES.map((node) => {
                const isActive = status === node;
                const isPast = STATUS_NODES.indexOf(node) < STATUS_NODES.indexOf(status);
                
                return (
                  <div key={node} onClick={() => setStatus(node)} className="relative z-10 flex flex-col items-center gap-2 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full transition-all relative ${isActive || isPast ? 'bg-[#1946b0] shadow-[0_0_12px_rgba(25,70,176,0.8)] border-2 border-[#111115]' : 'bg-[#131318] border-2 border-[#434653] group-hover:border-[#1946b0]'}`}>
                      {isActive && <div className="absolute inset-0 rounded-full bg-white opacity-20"></div>}
                    </div>
                    <span className={`text-xs font-semibold font-[Space_Grotesk] absolute -bottom-7 whitespace-nowrap transition-colors ${isActive ? 'text-white font-bold' : 'text-gray-500 group-hover:text-gray-300'}`}>{node}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <Label optional>Links</Label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" style={{ fontSize: '18px' }}>code</span>
              <input type="url" value={github} onChange={(e) => setGithub(e.target.value)}
                placeholder="GitHub Repository URL"
                className={inputCls + " pl-10"} />
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" style={{ fontSize: '18px' }}>rocket_launch</span>
              <input type="url" value={demo} onChange={(e) => setDemo(e.target.value)}
                placeholder="Demo / Deployed App URL"
                className={inputCls + " pl-10"} />
            </div>
          </div>

          {/* Visibility */}
          <div>
            <Label>Visibility</Label>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-[#434653]/30">
              <span className="material-symbols-outlined text-gray-500" style={{ fontSize: '20px' }}>
                {isPublic ? 'public' : 'lock'}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white font-[Space_Grotesk]">
                  {isPublic ? 'Public — All of VIT' : 'Private — Invite Only'}
                </p>
                <p className="text-xs text-gray-500 font-[Manrope] mt-0.5">
                  {isPublic ? 'Anyone at VIT can discover this project.' : 'Only people you invite can see this.'}
                </p>
              </div>
              <Toggle
                enabled={isPublic}
                setEnabled={setIsPublic}
                labelOff="Private"
                labelOn="Public"
              />
            </div>
          </div>
        </Card>
      </div>

      {/* ── Sticky Footer Actions ──────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-t border-[#434653]/30" />
        <div className="relative max-w-5xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <p className="text-xs text-gray-600 font-[Manrope] hidden md:block">
            All changes are auto-saved as a draft.
          </p>
          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="px-6 py-2.5 rounded-xl border border-[#434653]/60 text-gray-300 text-sm font-semibold font-[Space_Grotesk] hover:border-gray-400 hover:text-white hover:bg-white/5 transition-all active:scale-95"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="px-8 py-2.5 rounded-xl bg-[#1946b0] text-white text-sm font-bold font-[Space_Grotesk] hover:bg-[#2255cc] transition-all active:scale-95 shadow-[0_0_20px_rgba(25,70,176,0.4)] hover:shadow-[0_0_30px_rgba(25,70,176,0.6)] flex items-center gap-2"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>rocket_launch</span>
              Launch Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InitiateProject;
