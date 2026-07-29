import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { MyDay } from './pages/MyDay';
import { Track } from './pages/Track';
import { Goals } from './pages/Goals';
import { Insights } from './pages/Insights';
import { Reflection } from './pages/Reflection';
import { Settings } from './pages/Settings';
import { LoginModal } from './components/auth/LoginModal';
import { UserProfile } from './types';

export function App() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = sessionStorage.getItem('day24_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (profile: UserProfile) => {
    sessionStorage.setItem('day24_user', JSON.stringify(profile));
    setUser(profile);
  };

  if (!user) {
    return <LoginModal onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="day" element={<MyDay />} />
          <Route path="track" element={<Track />} />
          <Route path="goals" element={<Goals />} />
          <Route path="insights" element={<Insights />} />
          <Route path="reflection" element={<Reflection />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;