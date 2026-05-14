import DetailsPage from './pages/DetailsPage';
import DiscoverPage from './pages/DiscoverPage';
import HomepagePage from './pages/HomepagePage';
import SiteIndexPage from './pages/SiteIndexPage';
import ProfilePage from './pages/ProfilePage';
import ProjectDescPage from './pages/ProjectDescPage';
import RegisterPage from './pages/RegisterPage';
import SelfProfilePage from './pages/SelfProfilePage';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TopNavBar from './components/TopNavBar';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import PrivateDashboard from './pages/PrivateDashboard';
import PublicProfile from './pages/PublicProfile';
import ProjectDetail from './pages/ProjectDetail';
import SearchResults from './pages/SearchResults';
import InitiateProject from './pages/InitiateProject';

/* Pages that get the full-screen layout (no shared nav/footer) */
const FULLSCREEN_ROUTES = ['/profile/setup', '/register'];

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

function AppShell() {
  return (
    <Routes>
          <Route path="/converted-detailspage" element={<DetailsPage />} />
          <Route path="/converted-discoverpage" element={<DiscoverPage />} />
          <Route path="/converted-homepagepage" element={<HomepagePage />} />
          <Route path="/converted-siteindexpage" element={<SiteIndexPage />} />
          <Route path="/converted-profilepage" element={<ProfilePage />} />
          <Route path="/converted-projectdescpage" element={<ProjectDescPage />} />
          <Route path="/converted-registerpage" element={<RegisterPage />} />
          <Route path="/converted-selfprofilepage" element={<SelfProfilePage />} />
      {/* ── Full-screen routes (own navbar baked in) ── */}
      <Route path="/profile/setup" element={<Onboarding />} />
      <Route path="/register" element={<Navigate to="/profile/setup" replace />} />

      {/* ── Standard shell routes ── */}
      <Route path="/*" element={<StandardShell />} />
    </Routes>
  );
}

function StandardShell() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNavBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/converted-detailspage" element={<DetailsPage />} />
          <Route path="/converted-discoverpage" element={<DiscoverPage />} />
          <Route path="/converted-homepagepage" element={<HomepagePage />} />
          <Route path="/converted-siteindexpage" element={<SiteIndexPage />} />
          <Route path="/converted-profilepage" element={<ProfilePage />} />
          <Route path="/converted-projectdescpage" element={<ProjectDescPage />} />
          <Route path="/converted-registerpage" element={<RegisterPage />} />
          <Route path="/converted-selfprofilepage" element={<SelfProfilePage />} />
          <Route path="/" element={<Navigate to="/projects" replace />} />
          <Route path="/projects" element={<Dashboard />} />
          <Route path="/projects/new" element={<InitiateProject />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/profile/me" element={<PrivateDashboard />} />
          <Route path="/profile/:userId" element={<PublicProfile />} />
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
              <h1 className="text-4xl font-display font-bold">Page Under Development</h1>
              <p className="text-gray-400">We're building this part of VSEARCH.</p>
              <a href="/projects" className="btn-primary mt-4">Go Back Home</a>
            </div>
          } />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50 py-12 px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-display font-black text-2xl tracking-tighter italic">VSEARCH</div>
          <div className="flex gap-8 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">API Status</a>
            <a href="#" className="hover:text-primary transition-colors">Changelog</a>
          </div>
          <div className="text-xs text-gray-600">
            © 2024 VSEARCH ENGINE. BUILT FOR DEVELOPERS.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
