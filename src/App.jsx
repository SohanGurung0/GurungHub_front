import { useState } from 'react';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import HeroCarousel from '@/components/HeroCarousel/HeroCarousel';
import GameGrid from '@/components/GameGrid/GameGrid';
import Footer from '@/components/Footer/Footer';
import AuthModal from '@/components/AuthModal/AuthModal';
import AdminPage from '@/components/AdminPage/AdminPage';
import { useAuth } from '@/context/AuthContext';

export default function App() {
  const { user } = useAuth();
  const [authModalMode, setAuthModalMode] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);

  if (showAdmin && user?.role === 'admin') {
    return <AdminPage onBack={() => setShowAdmin(false)} />;
  }

  return (
    // Outer shell fills exactly the viewport — nothing scrolls except main
    <div className="h-screen flex flex-col font-primary overflow-hidden transition-colors bg-page text-text-primary">
      {/* Header: static, never scrolls away */}
      <Header
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onOpenAdmin={() => setShowAdmin(true)}
      />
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

      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
        />
      )}
    </div>
  );
}
