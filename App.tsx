import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { LinkEditor } from './pages/LinkEditor';
import { PublicProfile } from './pages/PublicProfile';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/editor" element={<LinkEditor />} />
        <Route path="/u/:username" element={<PublicProfile />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
