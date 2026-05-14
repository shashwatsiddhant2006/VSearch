import React from 'react';

export default function DiscoverPage() {
    return (
        <div className="html-converted-page bg-[#0a0a0a] min-h-screen text-white">
            {/* Converted from discover.html */}
            {/*  TopNavBar  */}
<nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-lg flex justify-between items-center px-6 md:px-12 py-4">
<div className="flex items-center gap-8">
<span className="text-2xl font-black text-white tracking-tighter italic">VSEARCH</span>
<div className="hidden md:flex items-center gap-6 font-['Inter'] text-sm font-medium tracking-tight">
<a className="text-[#adaaaa] hover:text-white transition-colors" href="#">Feed</a>
<a className="text-[#91aaff] border-b-2 border-[#1946b0] pb-1" href="#">Projects</a>
<a className="text-[#adaaaa] hover:text-white transition-colors" href="#">Community</a>
<a className="text-[#adaaaa] hover:text-white transition-colors" href="#">About</a>
</div>
</div>
<div className="flex items-center gap-4">
<div className="hidden sm:flex relative items-center">
<span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-lg">search</span>
<input className="bg-surface-container-high border-none rounded-lg py-2 pl-10 pr-4 text-sm w-48 lg:w-64 focus:ring-1 focus:ring-primary transition-all placeholder:text-on-surface-variant" placeholder="Search Projects..." type="text" />
</div>
<button className="material-symbols-outlined text-on-surface-variant hover:text-white transition-all active:scale-95">notifications</button>
<button className="material-symbols-outlined text-on-surface-variant hover:text-white transition-all active:scale-95">settings</button>
<div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 active:scale-95 transition-transform cursor-pointer">
<img className="w-full h-full object-cover" data-alt="close up professional headshot of a developer in high key lighting with a neutral modern office background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABSmrBz7mEzvHcAbXzfkhnHEv6-a82S8C3CjpgonCboI-fmXyWeHC4OuF9Y-hfMr1CQHFINBOJYi10zgIaRMJHiQt8ilasOU6YzKh6S8oXtP47Nue0i3yWVrQrjyz_fL0vkw7vHapD2tCX2LQZ7VlTg7V9qzLcNvZRPBXKJzrkNyqT9g5sli90ZOzCEIiuPIPTcZqCoCmlfZngc2TG1JnLeUgjfzjfShnIo1C7rDGhuxquKdgyfzBK5jjfzCIAxyz-fV9lt3GzCfmu" />
</div>
</div>
</nav>
<main className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
{/*  Hero Section  */}
<section className="flex flex-col items-center text-center mb-16">
<h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 max-w-2xl">Join a Project
            </h1>
<div className="relative w-full max-w-3xl group">
<div className="absolute inset-0 bg-[#1946b0] blur-xl opacity-10 group-focus-within:opacity-20 transition-opacity"></div>
<div className="relative flex items-center bg-surface-container-lowest border border-[#1946b0]/40 rounded-full px-6 py-4 transition-all focus-within:ring-4 focus-within:ring-primary/20">
<span className="material-symbols-outlined text-[#91aaff] mr-4">search</span>
<input className="bg-transparent border-none focus:ring-0 text-on-surface text-lg w-full placeholder:text-on-surface-variant/50" placeholder="Search Projects by Title, Skill, or Tag..." type="text" />
</div>
</div>
{/*  Category Bubbles  */}
<div className="flex flex-wrap justify-center gap-3 mt-10">
<button className="px-6 py-2 rounded-full text-sm font-semibold border border-outline-variant/30 text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all active:scale-95">Frontend Dev</button>
<button className="px-6 py-2 rounded-full text-sm font-semibold border border-outline-variant/30 text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all active:scale-95">Backend/Rust</button>
<button className="px-6 py-2 rounded-full text-sm font-semibold bg-[#1946b0] text-white shadow-lg shadow-primary/20 active:scale-95 transition-all">AI/ML</button>
<button className="px-6 py-2 rounded-full text-sm font-semibold border border-outline-variant/30 text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all active:scale-95">Web3</button>
<button className="px-6 py-2 rounded-full text-sm font-semibold border border-outline-variant/30 text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all active:scale-95">Design Systems</button>
<button className="px-6 py-2 rounded-full text-sm font-semibold border border-outline-variant/30 text-on-surface-variant hover:text-white hover:bg-surface-container-high transition-all active:scale-95">Data Science</button>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1946b0] text-white hover:bg-primary transition-colors active:scale-90">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</section>
{/*  Recommended Projects Section  */}
<section>
<div className="flex justify-between items-end mb-8">
<div>
<span className="font-['Inter'] text-[10px] uppercase tracking-[0.2em] font-semibold text-primary mb-2 block">Curated for you</span>
<h2 className="text-3xl font-bold text-white tracking-tight">Recommended Projects</h2>
</div>
<button className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                    View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
{/*  3-Column Grid  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{/*  Project Card 1  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined text-on-surface-variant hover:text-primary">bookmark</span>
</div>
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="minimalist geometric logo for a tech startup in neon blue and dark slate colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcZrnOFlnN_XMpNq7iRdOaECDvIeKuNTqw4Hc9lWxwU6Pukh92rsQH_PZhCmjIlrZ5h3BIGlLI11d1istVrz2gbO0mxtys_jk3IV1yJ5ArRouhMw1Dy786jzTaB7e2UCB7BC8zFBcbrymangIcq_A6Dwc2qZWtGzsU_dHz78-5_nf3hpqDZeEQRXOowO9xXoSa-nJoLiq8uE3OVzrULV6Yx3YeLHvhKTpzn3bfOeyuiuD-dIzCgavLP07EGXuhckoYwyDc55BD2Xxp" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">NeuralNexus Core</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        An open-source distributed training engine for large scale transformer models using Rust and WASM.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#AI</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#ML</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#RUST</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
{/*  Project Card 2  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="abstract vector symbol representing connection and data nodes in deep purple and indigo tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtH-NqocBB4nIbXeS5Vvo7l6M5sAMJz3u0T-Srv2n0F5zEGS3syHcd4O96ptC6u93MAIiqHqrpMUutkvxh9WmxtK2g9Jd-jtwIoaXMq5s84o9b4zujKqygcn0AmUrcSjmEvtG786xapfQz2qzDTcQv_9dgRy61k22k-kPr0wVSH5mKd28FYV72J8Q-DfmWUIhQVa_WLdlmghp6MMmGbPUTzVjD95MdoDdFwqhzCtpEymPmQfmXOpjr8OcstNcSEZ63kd72Vx6Hys9p" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Vortex UI Framework</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        The definitive design system for high-performance dashboard interfaces with built-in accessibility.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#UI</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#DESIGN</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#REACT</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
{/*  Project Card 3  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="sleek modern crypto brand icon using metallic textures and sharp angles" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOBbittMh9kdYcLYnl16y0UsKdXCkBVlFj5kIwn1ImZmwMaKgqKd8TnqmRD_bIP1SKPkcQUGdv879BP73GGDX3W7hv6zI7Yr_a22GgxrJFBO-0h_dTH22zTXMaiZ1D3U_VymVAAt6iKCnZVSFiWU12DltkCtcgt92adzZmZhoXcYABBjsTqGxgm2RJvDlcfCrE3r6DAflHwJk7_Pt16LsqbG1A3cor5JkIRI7Wno06aesNFoeJ2A9VZSo0LgrNsYhYfhogpWlTg6ZA" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">EtherFlow Protocol</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        A decentralized liquidity layer for multi-chain assets with zero-knowledge proof verification.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#WEB3</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#ZKPROOFS</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#DEFI</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
{/*  Project Card 4  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="circular icon with a stylized flame in vibrant orange and black for a high performance tool" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJCNZ0AoBEwpMtehffibw5a9L4C_FMBHiS5pDv_R7-pFkFA_9nmivRhNnv8Qg_pQ7TKMGdUxD545gz3u76tcG9Dr6-0SSOiYZvMWG9i5uXMpeUYEWn2l3UHC6LxiXhlay6gdhHUfw8z1Pv_1LsTeoL4tl5y31S-nYhtL7tB9F5Elde4iL3YqePXyoEZXp6dmg_I_7MtFU6kdL7soPvI6fLfbvFAbJRqPfa0NPTSFwqC8mOsPS5YEWXrIngNXzwD32LTEzqz4kz7eKM" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Blaze DB</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        Ultra-fast key-value store optimized for modern SSD architectures and non-volatile memory.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#DATABASE</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#LOW-LEVEL</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#CPP</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
{/*  Project Card 5  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="modern minimal leaf icon in silver and white representing clean energy tech" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe0qfxRxFGU-WYZpOfD3-q3urb_ZHvJOSXH6e4h77O5OwQdaINWx8l4VtqcMiunTrin1BijWPfm8Fq1uOEFsCa-IOc06kNbp6hiiMqaWKbe9gOgPFd3flOY3HmxfnV1en_enal4yVhtdqyB1UvechxzQp8zze0mau8NdUbgrWGDGnfEj4S3XvJjZBbqU_NVoF5gonqjgndoJqlcrYSc6EWcJSTeHkyCXd1-pxKf_usqMLpflGHi_Me9pe7b20NpiMdzQMBtkU5NUVn" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">EcoSync Analytics</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        Real-time carbon tracking API for corporate infrastructure and supply chain management.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#DATA</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#API</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#NODEJS</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
{/*  Project Card 6  */}
<div className="bg-surface-container-low hover:bg-surface-container-high p-6 rounded-xl transition-all duration-300 group cursor-pointer relative overflow-hidden">
<div className="w-14 h-14 bg-surface-container-highest rounded-lg flex items-center justify-center mb-6 overflow-hidden border border-outline-variant/10">
<img className="w-10 h-10 object-contain" data-alt="minimalist white shield icon with subtle cyan glow on a dark grey background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBneNJyzJsJnvDVtu3UVgDH7fc6gENo2FYDIY_faF7wYDZtE2ABxpEz_LSELI3EWn6ZbZZGHI8JLGoJF8FLZnkDAXfbt_-a9-YVEfGXkZIFUIiRh1XiD1CvBrIEQJUwqhQ9Pf4iwVvp0aRHklVQ2DpUV73QQA6jEo8PlcgCUpHUOc53qMDJp-Zx_ShRlsFWnrBHgo7O3aQApiboUYz0_Pq9buU-CwzZE0170R4DkkrDG_0fHzRU-yzKatz-g13Mq9QDxh30Nr5vTIRZ" />
</div>
<h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Sentinel OS</h3>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2 leading-relaxed">
                        A security-hardened microkernel for edge computing and critical IoT infrastructure.
                    </p>
<div className="flex flex-wrap gap-2 mb-8">
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#SECURITY</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#IOT</span>
<span className="px-2 py-1 bg-surface-container-highest text-[10px] uppercase tracking-wider font-bold text-on-surface-variant rounded">#C</span>
</div>
<button className="w-full py-3 rounded-full bg-[#1946b0] text-white font-bold text-sm tracking-wide active:scale-95 transition-all flex items-center justify-center gap-2">
                        Explore <span className="material-symbols-outlined text-sm">east</span>
</button>
</div>
</div>
</section>
</main>
{/*  Footer  */}
<footer className="bg-[#0e0e0e] bg-[#131313] mt-20">
<div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-8 gap-6 border-t border-outline-variant/10">
<div className="text-white font-black text-lg">STITCH</div>
<div className="flex flex-wrap justify-center gap-8 font-['Inter'] text-[10px] uppercase tracking-[0.2em] font-semibold">
<a className="text-[#484847] hover:text-[#91aaff] transition-colors" href="#">Documentation</a>
<a className="text-[#484847] hover:text-[#91aaff] transition-colors" href="#">API Reference</a>
<a className="text-[#484847] hover:text-[#91aaff] transition-colors" href="#">Status</a>
<a className="text-[#484847] hover:text-[#91aaff] transition-colors" href="#">System Architecture</a>
</div>
<div className="font-['Inter'] text-[10px] uppercase tracking-[0.2em] font-semibold text-[#484847]">
                © 2024 STITCH TERMINAL NOCTURNE
            </div>
</div>
</footer>
        </div>
    );
}
