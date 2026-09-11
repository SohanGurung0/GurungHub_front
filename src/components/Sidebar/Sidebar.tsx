"use client";
import Link from 'next/link';

export default function Sidebar() {
  const popularTags = ['2D', 'Horror', 'Pixel Art', 'Simulation', 'Visual Novel'];
  const browseCategories = ['Games', 'Game assets', 'Tools', 'Physical games'];
  const priceRanges = [
    { label: 'Free', href: '#' },
    { label: 'Under $5', href: '#' },
    { label: 'Under $15', href: '#' },
    { label: 'On Sale', href: '#' },
    { label: 'Top Paid', href: '#' },
  ];

  return (
    <aside className="w-48 hidden lg:block p-4 flex-shrink-0 overflow-y-auto h-full transition-colors relative z-10 bg-sidebar border-r border-border-theme shadow-border">
      {/* 1. Popular Tags Section (Above Browse) */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase mb-2 tracking-wider text-text-muted">
          Popular Tags
        </h2>
        <ul className="space-y-1 text-sm flex flex-wrap gap-1.5">
          {popularTags.map((tag) => (
            <li key={tag}>
              <Link
                href="#"
                className="inline-block py-1 px-2.5 rounded-md text-xs font-medium transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-md hover:border-brand-red !hover:text-brand-red active:scale-95 group text-text-primary bg-page border border-border-theme"
              >
                <span className="group-hover:text-brand-red transition-colors">#{tag}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Browse Section */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase mb-2 tracking-wider text-text-muted">
          Browse
        </h2>
        <ul className="space-y-1 text-sm">
          {browseCategories.map((cat) => (
            <li key={cat}>
              <Link
                href="#"
                className="group flex items-center px-2 py-1.5 rounded transition-all duration-200 transform hover:translate-x-1 hover:bg-brand-red/10 text-text-primary"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red opacity-0 -ml-1 mr-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                <span className="font-medium text-sm transition-colors group-hover:text-brand-red">{cat}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. Games by Price Section */}
      <div className="mb-6">
        <h2 className="text-xs font-bold uppercase mb-2 tracking-wider text-text-muted">
          Games by Price
        </h2>
        <ul className="space-y-1 text-sm">
          {priceRanges.map((price) => (
            <li key={price.label}>
              <Link
                href={price.href}
                className="group flex items-center px-2 py-1.5 rounded transition-all duration-200 transform hover:translate-x-1 hover:bg-brand-red/10 text-text-primary"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red opacity-0 -ml-1 mr-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                <span className="font-medium text-sm transition-colors group-hover:text-brand-red">{price.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Social Handles (Instagram, LinkedIn, Twitter/X, Discord) */}
      <div className="pt-2 border-t border-border-theme">
        <h2 className="text-xs font-bold uppercase mb-2.5 tracking-wider text-text-muted">
          Follow Us
        </h2>
        <div className="flex items-center space-x-2">
          {/* Instagram */}
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-red group text-text-muted bg-page border border-border-theme"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg className="w-4 h-4 transition-colors group-hover:text-brand-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </Link>

          {/* LinkedIn */}
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-red group text-text-muted bg-page border border-border-theme"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg className="w-4 h-4 transition-colors group-hover:text-brand-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </Link>

          {/* Twitter / X
          <Link
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-red group text-text-muted bg-page border border-border-theme"
            aria-label="Twitter / X"
            title="Twitter"
          >
            <svg className="w-4 h-4 transition-colors group-hover:text-brand-red" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>
*/}
          {/* Discord */}
          <Link
            href="https://discord.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:text-brand-red group text-text-muted bg-page border border-border-theme"
            aria-label="Discord"
            title="Discord"
          >
            <svg className="w-4 h-4 transition-colors group-hover:text-brand-red" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </Link>
        </div>
      </div>
    </aside>
  );
}
