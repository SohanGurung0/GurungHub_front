import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

const DEVLOGS = [
  {
    id: 1,
    category: 'AUDIO DESIGN',
    filterKey: 'All posts',
    timeAgo: '1 day ago',
    title: 'Designing tactile audio for Cozy Coco Catcher',
    excerpt: 'Synthesizing acoustic xylophones with modular synth patches to achieve true cozy satisfaction.',
    author: '@TropicalPixel',
    thumbnail: 'https://placehold.co/240x150/164e63/fbbf24?text=Audio+Design',
  },
  {
    id: 2,
    category: 'POSTMORTEM',
    filterKey: 'Postmortems',
    timeAgo: '3 days ago',
    title: 'Postmortem: 72 hours of coffee and pixel shaders in GBJAM',
    excerpt: 'What went right, what completely shattered, and why we will definitely do it again next month.',
    author: '@RetroWren',
    thumbnail: 'https://placehold.co/240x150/1e1b4b/f43f5e?text=GBJAM+Shaders',
  },
  {
    id: 3,
    category: 'AUDIO DESIGN',
    filterKey: 'Following',
    timeAgo: '1 day ago',
    title: 'Layering procedural rain and foley in Forbidden Solitaire',
    excerpt: 'Building a lightweight WebAudio mixer that reacts dynamically to card flips and tension.',
    author: '@CinderVessel',
    thumbnail: 'https://placehold.co/240x150/2d1b1b/e11d48?text=WebAudio+Foley',
  },
  {
    id: 4,
    category: 'POSTMORTEM',
    filterKey: 'Postmortems',
    timeAgo: '3 days ago',
    title: 'Postmortem: Shipping a 64MB browser roguelike in 4 weeks',
    excerpt: 'Lessons on scope discipline, custom texture atlasing, and WebAssembly memory budgets.',
    author: '@RetroWren',
    thumbnail: 'https://placehold.co/240x150/111827/38bdf8?text=WASM+Postmortem',
  },
  {
    id: 5,
    category: 'RELEASE NOTES',
    filterKey: 'Release notes',
    timeAgo: '5 days ago',
    title: 'About Time! adds a new puzzle chapter',
    excerpt: 'A look at how we teach time loops with smaller rooms, clearer cues, and a few new surprises.',
    author: '@AboutTimeDev',
    thumbnail: 'https://placehold.co/240x150/1a2e1a/22c55e?text=Release+Notes',
  },
];

const POPULAR_TOPICS = [
  '#GameDesign',
  '#PixelArt',
  '#Postmortem',
  '#Audio',
  '#ReleaseNotes',
  '#WebGames',
];

const INITIAL_CREATORS = [
  { name: 'CinderVessel Studios', desc: 'Horror and experimental card games', following: false },
  { name: 'TropicalPixel', desc: 'Small, cozy browser games', following: false },
  { name: 'RetroWren', desc: 'Pixel art and retro game jams', following: false },
];

export default function DevLogsPage({ onOpenAuth }) {
  const [activeTab, setActiveTab] = useState('All posts');
  const [sortBy, setSortBy] = useState('Latest first');
  const [creators, setCreators] = useState(INITIAL_CREATORS);

  const tabs = ['All posts', 'Following', 'Release notes', 'Postmortems'];

  const filteredLogs = DEVLOGS.filter((log) => {
    if (activeTab === 'All posts') return true;
    return log.filterKey === activeTab;
  });

  const sortedLogs = sortBy === 'Oldest first' ? [...filteredLogs].reverse() : filteredLogs;

  const toggleFollow = (name) => {
    setCreators((prev) =>
      prev.map((c) => (c.name === name ? { ...c, following: !c.following } : c))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-page text-text-primary transition-colors">
      <Header onOpenAuth={onOpenAuth} />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          {/* Breadcrumb + Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-text-muted mb-1">
                <Link to="/" className="hover:text-brand-red">Community</Link>
                <span className="mx-1.5">/</span>
                <span className="text-text-primary font-medium">Developer logs</span>
              </p>
              <h1 className="text-3xl font-bold tracking-tight">Developer Logs</h1>
              <p className="text-sm text-text-muted mt-1">
                Progress updates, release notes, and lessons from indie game developers.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold bg-brand-red text-white hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              <span>+</span>
              <span>Write a devlog</span>
            </button>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-border-theme">
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-red text-white border-brand-red'
                        : 'bg-card text-text-primary border-border-theme hover:border-brand-red'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-md text-xs font-medium bg-card text-text-primary border border-border-theme focus:outline-none focus:ring-1 focus:ring-brand-red cursor-pointer"
              aria-label="Sort devlogs"
            >
              <option>Latest first</option>
              <option>Oldest first</option>
            </select>
          </div>

          {/* 2-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Latest devlogs */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-bold">Latest devlogs</h2>

              <div className="space-y-3">
                {sortedLogs.map((post) => (
                  <article
                    key={post.id}
                    className="bg-card border border-border-theme rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-brand-red/60 transition-colors"
                  >
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full sm:w-40 h-24 object-cover rounded border border-border-theme shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-page border border-border-theme text-text-primary">
                          {post.category}
                        </span>
                        <span className="text-xs text-text-muted">{post.timeAgo}</span>
                      </div>
                      <h3 className="text-base font-bold leading-snug">{post.title}</h3>
                      <p className="text-xs text-text-muted mt-1 line-clamp-2">{post.excerpt}</p>
                      <p className="text-xs text-text-muted mt-1.5">by {post.author}</p>
                    </div>
                    <button
                      type="button"
                      className="self-start sm:self-center px-3 py-1.5 rounded text-xs font-semibold bg-page border border-border-theme hover:border-brand-red hover:text-brand-red transition-colors shrink-0 cursor-pointer"
                    >
                      Read →
                    </button>
                  </article>
                ))}
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  className="px-4 py-2 rounded-md text-xs font-semibold bg-card border border-border-theme hover:border-brand-red hover:text-brand-red transition-colors cursor-pointer"
                >
                  Load more posts
                </button>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-5">
              {/* Popular topics */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-1">Popular topics</h2>
                <p className="text-xs text-text-muted mb-3">
                  Find posts about the parts of game development you care about.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_TOPICS.map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-1 rounded text-xs font-medium bg-page border border-border-theme hover:border-brand-red hover:text-brand-red cursor-pointer transition-colors"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Creators to follow */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-3">Creators to follow</h2>
                <div className="space-y-3">
                  {creators.map((creator) => (
                    <div key={creator.name} className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">{creator.name}</p>
                        <p className="text-[11px] text-text-muted truncate">{creator.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollow(creator.name)}
                        className={`px-3 py-1 rounded text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
                          creator.following
                            ? 'bg-brand-red text-white border-brand-red'
                            : 'bg-page text-text-primary border-border-theme hover:border-brand-red'
                        }`}
                      >
                        {creator.following ? 'Following' : 'Follow'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Writing your first devlog */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-1">Writing your first devlog?</h2>
                <p className="text-xs text-text-muted mb-3">
                  Start with one thing you tried, what changed, and a screenshot of your progress.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenAuth?.('login')}
                  className="px-3 py-1.5 rounded text-xs font-semibold bg-page border border-border-theme hover:border-brand-red hover:text-brand-red transition-colors cursor-pointer"
                >
                  Read the devlog guide →
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
