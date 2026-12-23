import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import HeroCarousel from '@/components/HeroCarousel/HeroCarousel';
import GameGrid from '@/components/GameGrid/GameGrid';
import Footer from '@/components/Footer/Footer';
import AuthModal from '@/components/AuthModal/AuthModal';
import AdminPage from '@/components/AdminPage/AdminPage';
import DevLogsPage from '@/components/DevLogsPage/DevLogsPage';
import GamesPage from '@/components/GamesPage/GamesPage';
import { useAuth } from '@/context/AuthContext';

function StorefrontPage({ onOpenAuth }) {
  return (
    // Outer shell fills exactly the viewport — nothing scrolls except main
    <div className="h-screen flex flex-col font-primary overflow-hidden transition-colors bg-page text-text-primary">
      {/* Header: static, never scrolls away */}
      <Header onOpenAuth={onOpenAuth} />
      {/* Body row fills remaining height */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: fixed-width, scrollable on its own if needed */}
        <Sidebar />
        {/* Main: takes all remaining space and scrolls independently */}
        <main className="flex-1 overflow-y-auto transition-colors bg-surface border-l border-border-theme">
          <div className="p-4 md:p-6 lg:p-8">
            <HeroCarousel />
            <GameGrid />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] text-gray-500 text-sm">
        Loading admin dashboard...
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function App() {
  const navigate = useNavigate();
  const [authModalMode, setAuthModalMode] = useState(null);

  const adminElement = (
    <AdminRoute>
      <AdminPage onBack={() => navigate('/')} />
    </AdminRoute>
  );

  return (
    <>
      <Routes>
        <Route path="/" element={<StorefrontPage onOpenAuth={setAuthModalMode} />} />
        <Route path="/games" element={<GamesPage onOpenAuth={setAuthModalMode} />} />
        <Route path="/devlogs" element={<DevLogsPage onOpenAuth={setAuthModalMode} />} />

        {/* Admin routes */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={adminElement} />
        <Route path="/admin/submissions" element={adminElement} />
        <Route path="/admin/users" element={adminElement} />
        <Route path="/admin/reports" element={adminElement} />
        <Route path="/admin/jams" element={adminElement} />
        <Route path="/admin/audit-log" element={adminElement} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
        />
      )}
    </>
  );
}
