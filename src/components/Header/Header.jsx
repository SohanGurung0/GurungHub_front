import { Link } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';

export default function Header({ onOpenAuth }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const navLinks = [
    { label: 'Browse Games', href: '/games' },
    { label: 'Upload Game', href: '#' },
    { label: 'Developer Logs', href: '/devlogs' },
    { label: 'Community', href: '#' },
  ];

  return (
    <header className="h-12 flex items-center px-4 z-20 flex-shrink-0 transition-colors bg-header border-b border-border-theme shadow-border">
      {/* 1. GurungHub Logo */}
      <Link to="/" className="font-bold text-xl flex items-center shrink-0 mr-3 md:mr-5 group">
        <span className="hover:!text-brand-red font-black tracking-tight group-hover:opacity-90 transition-opacity">
          GurungHub
        </span>
      </Link>

      {/* 2. Navigation Links */}
      <nav className="hidden lg:flex items-center space-x-1 md:space-x-2 text-[13px] font-semibold shrink-0">
        {navLinks.map((item) => (
          item.href.startsWith('/') ? (
            <Link
              key={item.label}
              to={item.href}
              className="px-2.5 py-1 rounded transition-all duration-200 hover:!text-brand-red hover:bg-black/5 dark:hover:bg-white/5 whitespace-nowrap group text-text-primary"
            >
              <span className="group-hover:text-brand-red transition-colors">{item.label}</span>
            </Link>
          ) : (
            <a
              key={item.label}
              href={item.href}
              className="px-2.5 py-1 rounded transition-all duration-200 hover:!text-brand-red hover:bg-black/5 dark:hover:bg-white/5 whitespace-nowrap group text-text-primary"
            >
              <span className="group-hover:text-brand-red transition-colors">{item.label}</span>
            </a>
          )
        ))}
      </nav>

      {/* 3. Longer Search Bar - kept directly between nav links and login button */}
      <div className="flex-1 max-w-xl mx-3 md:mx-6 min-w-[180px]">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search for games or creators"
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-md transition-colors focus:outline-none focus:ring-1 focus:ring-brand-red bg-input text-text-primary border border-border-theme"
          />
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* 4. Right side: Auth & Theme Toggle */}
      <div className="flex items-center space-x-2 md:space-x-4 shrink-0">
        {user ? (
          <div className="flex items-center space-x-2 md:space-x-3 text-sm font-medium">
            <span className="text-xs text-text-muted hidden sm:inline">
              {user.name} ({user.role})
            </span>
            {user.role === 'admin' && (
              <Link
                to="/admin/dashboard"
                className="px-2.5 py-1 rounded text-xs font-bold bg-brand-red text-white hover:opacity-90 cursor-pointer"
              >
                Admin
              </Link>
            )}
            <button
              type="button"
              onClick={logout}
              className="hover:!text-brand-red transition-colors whitespace-nowrap text-text-primary cursor-pointer"
            >
              Log out
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2 md:space-x-3 text-sm font-medium">
            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="hover:!text-brand-red transition-colors whitespace-nowrap group text-text-primary cursor-pointer"
            >
              <span className="group-hover:text-brand-red transition-colors">Log in</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth?.('register')}
              className="hover:!text-brand-red transition-colors whitespace-nowrap group text-text-primary cursor-pointer"
            >
              <span className="group-hover:text-brand-red transition-colors">Register</span>
            </button>
          </div>
        )}

        {/* Far right crescent / half moon mode toggle button */}
        <button
          onClick={toggleTheme}
          className="relative p-2 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center hover:opacity-80 active:scale-95 shrink-0 bg-card text-text-primary border border-border-theme shadow-border"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            /* Crescent Moon Icon for dark mode */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-amber-300"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            /* Half-moon crescent icon for light mode */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-indigo-600"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
