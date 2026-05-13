import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import NotificationDropdown from './NotificationDropdown';

const TopNavBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Feed', path: '/feed' },
    { name: 'Projects', path: '/projects' },
    { name: 'Community', path: '/community' },
    { name: 'About', path: '/about' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 h-16 w-full px-8 md:px-16 flex justify-between items-center">
      <div className="flex items-center gap-12">
        {/* Brand Logo */}
        <NavLink to="/feed" className="font-display font-black italic text-2xl text-white tracking-tighter">
          VSEARCH
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 items-center h-full">
          {navLinks.map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative py-5 text-sm font-medium transition-colors hover:text-white ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1946b0]"></div>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Search Bar — navigates to /search?q=... on submit */}
        <form onSubmit={handleSearch} className="relative hidden sm:flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-gray-500 text-lg">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Projects..."
            className="bg-surface border-none rounded-full py-1.5 pl-10 pr-4 w-64 text-sm text-white placeholder:text-gray-500 focus:ring-1 focus:ring-primary transition-all"
          />
        </form>

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-400">
          <NotificationDropdown />
          <button className="hover:text-white transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <NavLink to="/profile/me" className="w-8 h-8 rounded-full overflow-hidden border border-border hover:border-primary transition-all">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dBHgn-jAqu_fQmJTn21O-osJGIulpFI--2rJfRB3i_1GRji_oAMBA49nU7lnjwhr7JOJZoXF-pQSWpUd4lmRvRQL05G88WC4fRY_OchLQNe3KFoENKYtBSmoxvCIcBsAE7NVf5UsVmrIg4BWxeTd3X_DAHjs87bNiAJg8F_Uk8s1fsJzvto8snWYAd7aII0nDjtJI4vu37-MiXFuHvwSiQn14IVRk0cC4t8ArIjdtJejrakNp4LJ1loqbrH5xBpJEEnFw_phA0R9"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default TopNavBar;
