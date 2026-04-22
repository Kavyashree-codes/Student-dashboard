import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Lazy load pages for performance
const Dashboard = lazy(() => import('./pages/Dashboard'));

// Placeholder components for other routes
const Courses = () => (
  <div className="flex items-center justify-center h-[60vh] text-on-surface-variant italic font-display">
    Courses Management module coming soon...
  </div>
);
const Schedule = () => (
  <div className="flex items-center justify-center h-[60vh] text-on-surface-variant italic font-display">
    Academic Schedule module coming soon...
  </div>
);
const Settings = () => (
  <div className="flex items-center justify-center h-[60vh] text-on-surface-variant italic font-display">
    Account Settings module coming soon...
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-surface flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 ml-72 min-w-0">
          <Header />
          
          <div className="p-10 max-w-7xl mx-auto">
            <Suspense fallback={
              <div className="flex items-center justify-center h-[60vh]">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              </div>
            }>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </Suspense>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
