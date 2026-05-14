import React from 'react';

export default function ProfilePage() {
    return (
        <div className="html-converted-page bg-[#0a0a0a] min-h-screen text-white">
            {/* Converted from profile.html */}
            {/*  TopNavBar  */}
    <nav
        className="bg-black font-body-md text-label-md sticky top-0 z-50 border-b border-outline-variant/10 flex justify-between items-center h-16 w-full px-margin-desktop">
        <div className="flex items-center gap-xl">
            {/*  Brand Logo  */}
            <a className="font-black italic text-2xl text-white tracking-tighter" href="#">VSEARCH</a>
            {/*  Navigation Links  */}
            <div className="hidden md:flex gap-lg items-center h-full">
                <a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">Feed</a>
                <div className="relative flex items-center h-full">
                    <a className="text-white py-5" href="#">Projects</a>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-container"></div>
                </div>
                <a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">Community</a>
                <a className="text-on-surface-variant hover:text-white transition-colors py-5" href="#">About</a>
            </div>
        </div>
        <div className="flex items-center gap-md">
            {/*  Search Bar  */}
            <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-lg">search</span>
                <input
                    className="bg-surface-container border-none rounded-full py-1.5 pl-10 pr-4 w-64 text-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary-container transition-all"
                    placeholder="Search Projects..." type="text" />
            </div>
            {/*  Trailing Icons  */}
            <button className="text-on-surface-variant hover:text-white transition-colors p-1">
                <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-on-surface-variant hover:text-white transition-colors p-1">
                <span className="material-symbols-outlined">settings</span>
            </button>
            {/*  User Avatar  */}
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 ml-1">
                <img alt="Developer avatar" className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dBHgn-jAqu_fQmJTn21O-osJGIulpFI--2rJfRB3i_1GRji_oAMBA49nU7lnjwhr7JOJZoXF-pQSWpUd4lmRvRQL05G88WC4fRY_OchLQNe3KFoENKYtBSmoxvCIcBsAE7NVf5UsVmrIg4BWxeTd3X_DAHjs87bNiAJg8F_Uk8s1fsJzvto8snWYAd7aII0nDjtJI4vu37-MiXFuHvwSiQn14IVRk0cC4t8ArIjdtJejrakNp4LJ1loqbrH5xBpJEEnFw_phA0R9" />
            </div>
        </div>
    </nav>
    <main className="flex-grow w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl flex flex-col gap-xl">
        {/*  Profile Header  */}
        <section
            className="bg-surface-container rounded-xl border border-outline-variant/20 p-lg md:p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg relative overflow-hidden group">
            <div className="flex items-center gap-lg z-10">
                <div
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-outline-variant/40 shrink-0">
                    <img alt="Anushka Srivastava" className="w-full h-full object-cover"
                        data-alt="A professional portrait of a young female software engineering student in a high-tech studio environment. The lighting is soft but precise, creating a modern, understated mood. The background is a deep, dark slate, contrasting gently with subtle blue luminous accents on her attire. The overall visual style aligns with a high-performance developer aesthetic."
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoFoaBTjJXS858MHbZ1EoKVubaTnRgbAZXyBW14-J9MMMw6Y36EPPzI3TyHY2vPR0PTh3Te5UuxqzyyIN2yACljytj_4JBq4PWZ5tgxuqgqgQQS9hmYaGlUI4B0Bu6YHx7HDyHwR5PFOSVx-n_Sz8iQy33W8mLHhsT1rvj27p0cfHHTdt9SJzD5H7IoXMg0yQu90vQeypGx18GQ5okA8-PhNHuFJJ0StRaMV-yTSgTi1j3slI7aKCMP4lGvTJ1urerDSK9Ob5GsevG" />
                </div>
                <div className="flex flex-col gap-sm">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Anushka Srivastava</h1>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">First-year B.Tech CSE student
                        building AI-powered web applications.</p>
                    <div className="flex gap-md mt-sm text-on-surface-variant">
                        <a className="hover:text-primary transition-colors flex items-center justify-center w-8 h-8 rounded-full bg-surface-variant/50 border border-outline-variant/20"
                            href="#">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path
                                    d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z">
                                </path>
                            </svg>
                        </a>
                        <a className="hover:text-primary transition-colors flex items-center justify-center w-8 h-8 rounded-full bg-surface-variant/50 border border-outline-variant/20"
                            href="#">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                <path
                                    d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z">
                                </path>
                            </svg>
                        </a>
                        <a className="hover:text-primary transition-colors flex items-center justify-center w-8 h-8 rounded-full bg-surface-variant/50 border border-outline-variant/20 font-bold text-xs"
                            href="#">
                            LC
                        </a>
                    </div>
                </div>
            </div>
            <div className="flex gap-md z-10 w-full md:w-auto">
                <button
                    className="flex-1 md:flex-none font-label-md text-label-md px-lg py-sm rounded-lg border border-outline-variant/40 text-on-surface hover:bg-surface-variant/30 transition-colors">Follow</button>
                <button
                    className="flex-1 md:flex-none font-label-md text-label-md px-lg py-sm rounded-lg bg-primary-container text-white hover:shadow-[0_0_15px_rgba(181,196,255,0.15)] transition-all">Message</button>
            </div>
            {/*  Decorative Glow  */}
            <div
                className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none">
            </div>
        </section>
        {/*  Main Content Grid  */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
            {/*  Left Column: Featured Projects  */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-lg">
                <h2 className="font-headline-md text-headline-md text-on-surface">Featured Projects</h2>
                <div className="flex flex-col gap-md">
                    {/*  Project Card 1  */}
                    <div
                        className="bg-surface-container rounded-xl border border-outline-variant/20 p-lg hover:border-outline-variant/50 transition-colors group flex flex-col justify-between min-h-[200px] relative overflow-hidden">
                        <div className="flex justify-between items-start mb-md z-10">
                            <div>
                                <h3
                                    className="font-headline-md text-headline-md text-primary-fixed-dim mb-xs flex items-center gap-xs">
                                    Karuna
                                    <span className="material-symbols-outlined text-sm opacity-50">open_in_new</span>
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">An AI-driven platform
                                    connecting volunteers with local community needs using real-time matching algorithms
                                    and geographic clustering.</p>
                            </div>
                            <span
                                className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">code</span>
                        </div>
                        <div className="flex justify-between items-end mt-auto z-10">
                            <div className="flex gap-sm">
                                <span
                                    className="bg-primary/10 border border-primary/20 text-primary px-sm py-xs rounded-md font-code-md text-code-md">React</span>
                                <span
                                    className="bg-primary/10 border border-primary/20 text-primary px-sm py-xs rounded-md font-code-md text-code-md">Node.js</span>
                            </div>
                            <button
                                className="font-label-md text-label-md px-md py-xs rounded bg-primary-container text-white hover:shadow-[0_0_15px_rgba(181,196,255,0.15)] transition-all flex items-center gap-xs">
                                View Code
                            </button>
                        </div>
                        <div
                            className="absolute inset-0 bg-gradient-to-br from-surface-container to-surface-container-low opacity-50 pointer-events-none">
                        </div>
                    </div>
                    {/*  Project Card 2  */}
                    <div
                        className="bg-surface-container rounded-xl border border-outline-variant/20 p-lg hover:border-outline-variant/50 transition-colors group flex flex-col justify-between min-h-[200px] relative overflow-hidden">
                        <div className="flex justify-between items-start mb-md z-10">
                            <div>
                                <h3
                                    className="font-headline-md text-headline-md text-primary-fixed-dim mb-xs flex items-center gap-xs">
                                    VSearch
                                    <span className="material-symbols-outlined text-sm opacity-50">open_in_new</span>
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">A hyper-fast, localized
                                    search utility built in C++ that indexes and retrieves files orders of magnitude
                                    faster than native OS solutions.</p>
                            </div>
                            <span
                                className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">memory</span>
                        </div>
                        <div className="flex justify-between items-end mt-auto z-10">
                            <div className="flex gap-sm">
                                <span
                                    className="bg-primary/10 border border-primary/20 text-primary px-sm py-xs rounded-md font-code-md text-code-md">C++</span>
                                <span
                                    className="bg-primary/10 border border-primary/20 text-primary px-sm py-xs rounded-md font-code-md text-code-md">CMake</span>
                            </div>
                            <button
                                className="font-label-md text-label-md px-md py-xs rounded bg-primary-container text-white hover:shadow-[0_0_15px_rgba(181,196,255,0.15)] transition-all flex items-center gap-xs">
                                View Code
                            </button>
                        </div>
                        <div
                            className="absolute inset-0 bg-gradient-to-br from-surface-container to-surface-container-low opacity-50 pointer-events-none">
                        </div>
                    </div>
                </div>
            </div>
            {/*  Right Column: Skills & Contributions  */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-xl">
                {/*  Skills  */}
                <div className="flex flex-col gap-md">
                    <h2
                        className="font-headline-md text-headline-md text-on-surface uppercase tracking-widest text-sm font-bold text-outline-variant">
                        Skills</h2>
                    <div className="flex flex-wrap gap-sm">
                        <span
                            className="bg-surface-container border border-outline-variant/20 text-on-surface font-label-md text-label-md px-md py-sm rounded-full">React</span>
                        <span
                            className="bg-surface-container border border-outline-variant/20 text-on-surface font-label-md text-label-md px-md py-sm rounded-full">Node.js</span>
                        <span
                            className="bg-surface-container border border-outline-variant/20 text-on-surface font-label-md text-label-md px-md py-sm rounded-full">C++</span>
                        <span
                            className="bg-surface-container border border-outline-variant/20 text-on-surface font-label-md text-label-md px-md py-sm rounded-full">Python</span>
                        <span
                            className="bg-surface-container border border-outline-variant/20 text-on-surface font-label-md text-label-md px-md py-sm rounded-full">Gemini
                            API</span>
                    </div>
                </div>
                {/*  Contributions  */}
                <div className="flex flex-col gap-md">
                    <h2
                        className="font-headline-md text-headline-md text-on-surface uppercase tracking-widest text-sm font-bold text-outline-variant">
                        Contributions</h2>
                    <div className="bg-surface-container rounded-xl border border-outline-variant/20 p-md">
                        {/*  Simulated Heatmap  */}
                        <div className="grid grid-cols-12 gap-1 mb-2 opacity-80">
                            {/*  Just generating some pseudo-random blocks for visual effect  */}
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/40"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/80"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/60"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/20"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/20"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/80"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/40"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/60"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/20"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/80"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container/40"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
                            <div className="w-3 h-3 rounded-sm bg-primary-container"></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-outline-variant font-code-md">
                            <span>Less</span>
                            <div className="flex gap-1 items-center">
                                <div className="w-2 h-2 rounded-sm bg-surface-variant"></div>
                                <div className="w-2 h-2 rounded-sm bg-primary-container/40"></div>
                                <div className="w-2 h-2 rounded-sm bg-primary-container/80"></div>
                                <div className="w-2 h-2 rounded-sm bg-primary-container"></div>
                            </div>
                            <span>More</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    {/*  Footer  */}
    <footer
        className="bg-surface-container-lowest dark:bg-surface-container-lowest text-primary dark:text-primary font-body-sm text-body-sm font-label-md text-label-md w-full py-xl border-t border-outline-variant/10 flat mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop mx-auto max-w-7xl">
            <div className="font-headline-md text-headline-md text-on-surface mb-md md:mb-0">Stitch</div>
            <div className="text-on-surface-variant mb-md md:mb-0">© 2024 Stitch Engine. Built for developers.</div>
            <div className="flex gap-lg">
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Security</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">API Status</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Changelog</a>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Terms</a>
            </div>
        </div>
    </footer>
        </div>
    );
}
