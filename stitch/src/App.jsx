import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import TopNavBar from './components/TopNavBar';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import RegistrationDetails from './pages/RegistrationDetails';
import Feed from './pages/Feed';
import PrivateDashboard from './pages/PrivateDashboard';
import PublicProfile from './pages/PublicProfile';
import ProjectDetail from './pages/ProjectDetail';
import SearchResults from './pages/SearchResults';
import Community from './pages/Community';
import About from './pages/About';
import InitiateProject from './pages/InitiateProject';

// Layout that shows TopNavBar for all app pages
const AppLayout = () => (
  <>
    <TopNavBar />
    <main className="flex-grow">
      <Outlet />
    </main>
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#131318]">
        <Routes>
          {/* Onboarding pages — no TopNavBar */}
          <Route path="/" element={<Register />} />
          <Route path="/onboarding/details" element={<RegistrationDetails />} />

          {/* App pages — TopNavBar via layout */}
          <Route element={<AppLayout />}>
            <Route path="/feed" element={<Feed />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Dashboard />} />
            <Route path="/projects/new" element={<InitiateProject />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/profile/me" element={<PrivateDashboard />} />
            <Route path="/profile/:userId" element={<PublicProfile />} />
          </Route>

          {/* 404 fallback */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
              <h1 className="text-4xl font-display font-bold text-white">Page Under Development</h1>
              <p className="text-gray-400">We're building this part of VSEARCH.</p>
              <a href="/projects" className="btn-primary mt-4">Go Back Home</a>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
