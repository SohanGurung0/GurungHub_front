import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

const QUICK_TAGS = [
  'All Games',
  '#Horror',
  '#Roguelike',
  '#VisualNovel',
  '#PixelArt',
  '#RetroComputing',
  '#LocalCoOp',
];

const PRICE_FILTERS = ['Any Price', 'Free', 'On Sale', '≤ $5'];

const SPOTLIGHT_SCREENSHOTS = [
  'https://placehold.co/240x135/1e1b4b/f43f5e?text=Screenshot+1',
  'https://placehold.co/240x135/2d1b1b/e11d48?text=Screenshot+2',
  'https://placehold.co/240x135/0f172a/38bdf8?text=Screenshot+3',
  'https://placehold.co/240x135/14532d/4ade80?text=Screenshot+4',
];

const FEATURED_GEMS = [
  { id: 1, title: 'Cozy Coco Catcher', price: 'FREE', desc: 'Wholesome incremental coconut arcade catcher.', tag: '#Simulation', platform: 'HTML5', thumbnail: 'https://placehold.co/320x200/164e63/fbbf24?text=Cozy+Coco+Catcher' },
  { id: 2, title: 'The Mariana Sequence', price: '$5.99', desc: 'NES-styled biological underwater platformer deep.', tag: '#Metroidvania', platform: 'Win/Mac', thumbnail: 'https://placehold.co/320x200/0c4a6e/38bdf8?text=Mariana+Sequence' },
  { id: 3, title: 'About Time!', price: 'WEB', desc: 'A blood-pumping, clock-building roguelike rhythm.', tag: '#BulletHell', platform: 'Browser', thumbnail: 'https://placehold.co/320x200/312e81/a78bfa?text=About+Time!' },
  { id: 4, title: 'Good Folk Cafe', price: '$6.99', desc: 'Forage wild herbs, brew bespoke coffees, and listen.', tag: '#Narrative', platform: 'Win/Linux', thumbnail: 'https://placehold.co/320x200/451a03/fbbf24?text=Good+Folk+Cafe' },
  { id: 5, title: 'Neon Katana: Rogue', price: '$8.25', desc: 'Ultra-responsive top-down slasher with procedural.', tag: '#ActionRoguelite', platform: 'Win/Mac', thumbnail: 'https://placehold.co/320x200/3b0764/e879f9?text=Neon+Katana' },
  { id: 6, title: 'Midnight Highway', price: 'FREE', desc: 'Untold cosmic horrors in a dark, empty highway fuel.', tag: '#PSXHorror', platform: 'Win/Linux', thumbnail: 'https://placehold.co/320x200/18181b/ef4444?text=Midnight+Highway' },
  { id: 7, title: 'Lockpicks-II', price: 'WEB', desc: 'A tactical lock-picking and safe-cracking spatial.', tag: '#Puzzle', platform: 'Web', thumbnail: 'https://placehold.co/320x200/1e293b/94a3b8?text=Lockpicks-II' },
  { id: 8, title: 'Punch Dungeon', price: '$3.50', desc: 'Punch your way to the underground goblin.', tag: '#BeatEmUp', platform: 'Win/Mac', thumbnail: 'https://placehold.co/320x200/450a0a/f97316?text=Punch+Dungeon' },
];

const FEATURED_JAMS = [
  { id: 1, title: 'GBJAM 13: 4-Color Legacy', time: '2d 14h left', desc: 'Create an original game adhering to the authentic 160x144 4-color Game Boy hardware limits.', stats: '3,420 joined · 412 entries', thumbnail: 'https://placehold.co/360x160/14532d/86efac?text=GBJAM+13' },
  { id: 2, title: '7DRL Challenge 2025', time: '5d 08h left', desc: 'Build a complete, unforgiving grid-based permadeath roguelike in seven days flat.', stats: '2,189 joined · 186 entries', thumbnail: 'https://placehold.co/360x160/1e1b4b/818cf8?text=7DRL+2025' },
  { id: 3, title: 'Micro-Horror Jam Vol. 4', time: 'Voting Phase', desc: 'Atmospheric 5-minute horror experiences. Community playtesting and votes now open.', stats: '1,840 joined · 328 entries', thumbnail: 'https://placehold.co/360x160/2d1b1b/f87171?text=Micro-Horror+Jam' },
];

const FRESH_GAMES = [
  { id: 9, title: 'Arena 4D', price: '$5.00', desc: 'Fight hyperdimensional.', tag: '#Action', platform: 'Win', thumbnail: 'https://placehold.co/320x200/172554/60a5fa?text=Arena+4D' },
  { id: 10, title: 'RUVN Reboot', price: 'FREE', desc: 'Kinematic visual novel.', tag: '#VisualNovel', platform: 'Web / Win', thumbnail: 'https://placehold.co/320x200/3b0764/f472b6?text=RUVN+Reboot' },
  { id: 11, title: 'Deep Trench 84', price: '$2.00', desc: 'Manage power and oxygen.', tag: '#Atmospheric', platform: 'Win/Mac/Linux', thumbnail: 'https://placehold.co/320x200/0f172a/22d3ee?text=Deep+Trench+84' },
  { id: 12, title: 'Dispatches 1940', price: 'WEB', desc: 'A spy agency dispatcher.', tag: '#InteractiveFiction', platform: 'Web', thumbnail: 'https://placehold.co/320x200/292524/d6d3d1?text=Dispatches+1940' },
];

const PLATFORMS = [
  { name: 'HTML5 In-Browser', count: '4,820' },
  { name: 'Windows', count: '8,110' },
  { name: 'macOS', count: '2,410' },
  { name: 'Linux', count: '1,910' },
  { name: 'Android', count: '980' },
];

const TAXONOMY = [
  '#Roguelike (1,842)',
  '#Horror (1,210)',
  '#PixelArt (3,120)',
  '#VisualNovel (980)',
  '#Cyberpunk (440)',
  '#Tabletop (420)',
  '#PICO-8 (390)',
  '#GameAssets (1,150)',
];

function matchesPrice(price, filter) {
  if (filter === 'Any Price') return true;
  if (filter === 'Free') return price === 'FREE' || price === 'WEB';
  if (filter === '≤ $5') {
    if (price === 'FREE' || price === 'WEB') return true;
    const num = parseFloat(price.replace('$', ''));
    return !Number.isNaN(num) && num <= 5;
  }
  return true;
}

export default function GamesPage({ onOpenAuth }) {
  const [selectedTag, setSelectedTag] = useState('All Games');
  const [selectedPrice, setSelectedPrice] = useState('Any Price');

  const filteredGems = FEATURED_GEMS.filter((g) => matchesPrice(g.price, selectedPrice));
  const filteredFresh = FRESH_GAMES.filter((g) => matchesPrice(g.price, selectedPrice));

  return (
    <div className="min-h-screen flex flex-col bg-page text-text-primary transition-colors">
      <Header onOpenAuth={onOpenAuth} />

      <main className="flex-1">
        {/* Quick Tags + Price Filter Bar */}
        <div className="border-b border-border-theme bg-header">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted mr-1">
                QUICK TAGS:
              </span>
              {QUICK_TAGS.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-red text-white border-brand-red'
                        : 'bg-page text-text-primary border-border-theme hover:border-brand-red'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-text-muted mr-1">Filter by:</span>
              {PRICE_FILTERS.map((pf) => {
                const active = selectedPrice === pf;
                return (
                  <button
                    key={pf}
                    type="button"
                    onClick={() => setSelectedPrice(pf)}
                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-red text-white border-brand-red'
                        : 'bg-page text-text-primary border-border-theme hover:border-brand-red'
                    }`}
                  >
                    {pf}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-8">
          {/* Spotlight Game */}
          <section className="bg-card border border-border-theme rounded-lg p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[16/9] rounded-md overflow-hidden bg-page border border-border-theme">
                <img
                  src="https://placehold.co/900x500/1e1b4b/f43f5e?text=Forbidden+Solitaire+Trailer"
                  alt="Forbidden Solitaire"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-black/70 text-white border border-white/20">
                  FEATURED OF THE WEEK
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-10 rounded-lg bg-black/75 text-white flex items-center justify-center border border-white/20">
                    ▶
                  </div>
                </div>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 text-[11px] rounded bg-black/70 text-gray-200">
                  GAMEPLAY TRAILER
                </span>
              </div>

              <p className="text-xs font-semibold text-text-muted">Watch Gameplay Trailer (0:58)</p>

              <div className="grid grid-cols-4 gap-2.5">
                {SPOTLIGHT_SCREENSHOTS.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Screenshot ${idx + 1}`}
                    className="w-full aspect-video object-cover rounded border border-border-theme"
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-text-muted mb-1">
                  <span className="font-bold uppercase tracking-wider">SPOTLIGHT GAME</span>
                  <span>★ 4.9 (142 ratings)</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight">Forbidden Solitaire</h1>
                <p className="text-xs text-text-muted mt-0.5">by CinderVessel Studios</p>

                <p className="text-sm text-text-muted mt-3 leading-relaxed">
                  A card-slashing horror roguelike about unearthing the forbidden contents of a cryptic 1995 PC CD-ROM.
                  Manipulate occult decks, break stack rules, and survive the corrupted daemon lurking inside the software.
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {['#CardGame', '#PsychologicalHorror', '#Retro90s', '#RogueLikeDeckBuilder'].map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[11px] rounded bg-page border border-border-theme">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-2">
                  <span className="inline-block px-2 py-0.5 text-[11px] rounded bg-page border border-border-theme">
                    Browser
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 rounded text-xs font-bold bg-brand-red text-white hover:opacity-90 cursor-pointer"
                >
                  Get the Game · $12.99
                </button>
                <button
                  type="button"
                  className="px-4 py-2 rounded text-xs font-semibold bg-page border border-border-theme hover:border-brand-red cursor-pointer"
                >
                  Play Demo (Web)
                </button>
              </div>
            </div>
          </section>

          {/* Main Catalogue Body + Right Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left 3 Columns */}
            <div className="lg:col-span-3 space-y-8">
              {/* Featured Indie Gems */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-bold inline mr-2">Featured Indie Gems</h2>
                    <span className="text-xs text-text-muted">— hand-curated weekly</span>
                  </div>
                  <button type="button" className="text-xs font-semibold px-2.5 py-1 rounded bg-card border border-border-theme hover:border-brand-red cursor-pointer">
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {filteredGems.map((game) => (
                    <div key={game.id} className="bg-card border border-border-theme rounded-lg overflow-hidden flex flex-col">
                      <img src={game.thumbnail} alt={game.title} className="w-full aspect-[16/10] object-cover" />
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold leading-tight">{game.title}</h3>
                            <span
                              className={`px-1.5 py-0.5 text-[10px] font-bold rounded shrink-0 ${
                                game.price === 'FREE'
                                  ? 'bg-brand-green text-white'
                                  : game.price === 'WEB'
                                    ? 'bg-page border border-border-theme text-text-primary'
                                    : 'bg-brand-red text-white'
                              }`}
                            >
                              {game.price}
                            </span>
                          </div>
                          <p className="text-xs text-text-muted mt-1 line-clamp-2">{game.desc}</p>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-text-muted mt-3 pt-2 border-t border-border-theme">
                          <span>{game.tag}</span>
                          <span>{game.platform}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Featured Game Jams */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-bold inline mr-2">Featured Game Jams</h2>
                    <span className="text-xs text-text-muted">#CreateTogether</span>
                  </div>
                  <button type="button" className="text-xs font-semibold px-2.5 py-1 rounded bg-card border border-border-theme hover:border-brand-red cursor-pointer">
                    Explore all jams (34 active)
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {FEATURED_JAMS.map((jam) => (
                    <div key={jam.id} className="bg-card border border-border-theme rounded-lg overflow-hidden flex flex-col">
                      <img src={jam.thumbnail} alt={jam.title} className="w-full h-28 object-cover" />
                      <div className="p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-bold">{jam.title}</h3>
                            <span className="text-[11px] text-text-muted shrink-0">{jam.time}</span>
                          </div>
                          <p className="text-xs text-text-muted mt-1.5">{jam.desc}</p>
                        </div>
                        <p className="text-[11px] text-text-muted mt-3 pt-2 border-t border-border-theme">
                          {jam.stats}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Fresh Games */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-bold inline mr-2">Fresh Games</h2>
                    <span className="text-xs text-text-muted">Constantly updating with the latest indie uploads</span>
                  </div>
                  <button type="button" className="text-xs font-semibold px-2.5 py-1 rounded bg-card border border-border-theme hover:border-brand-red cursor-pointer">
                    View more →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {filteredFresh.map((game) => (
                    <div key={game.id} className="bg-card border border-border-theme rounded-lg overflow-hidden flex flex-col">
                      <img src={game.thumbnail} alt={game.title} className="w-full aspect-[16/10] object-cover" />
                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold leading-tight">{game.title}</h3>
                            <span
                              className={`px-1.5 py-0.5 text-[10px] font-bold rounded shrink-0 ${
                                game.price === 'FREE'
                                  ? 'bg-brand-green text-white'
                                  : game.price === 'WEB'
                                    ? 'bg-page border border-border-theme text-text-primary'
                                    : 'bg-brand-red text-white'
                              }`}
                            >
                              {game.price}
                            </span>
                          </div>
                          <p className="text-xs text-text-muted mt-1 line-clamp-2">{game.desc}</p>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-text-muted mt-3 pt-2 border-t border-border-theme">
                          <span>{game.tag}</span>
                          <span>{game.platform}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bundle Banner */}
              <section className="bg-card border border-border-theme rounded-lg p-5 flex flex-col sm:flex-row items-center gap-5">
                <img
                  src="https://placehold.co/220x150/1f2937/f97316?text=Winter+Bundle"
                  alt="GurungHub Indie Support Winter Bundle"
                  className="w-full sm:w-48 h-32 object-cover rounded border border-border-theme shrink-0"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-page border border-border-theme">
                      SPECIAL BUNDLE
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-brand-red text-white">
                      SAVE 88%
                    </span>
                    <span className="text-xs text-text-muted">Ends in 4 days</span>
                  </div>
                  <h3 className="text-lg font-bold">GurungHub Indie Support Winter Bundle</h3>
                  <p className="text-xs text-text-muted mt-1">
                    Get 14 celebrated grassroots games including Mariana Sequence, Neon Katana, and art zines.
                    100% of GurungHub host proceeds support open-source indie tool creators.
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      type="button"
                      className="px-3.5 py-1.5 rounded text-xs font-bold bg-brand-red text-white hover:opacity-90 cursor-pointer"
                    >
                      Buy Bundle for $10.00
                    </button>
                    <span className="text-xs text-text-muted">($85.00 Value · 14 items)</span>
                  </div>
                </div>
              </section>

              {/* Bottom CTA */}
              <section className="bg-card border border-border-theme rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold">Don&apos;t see anything you like?</h3>
                  <p className="text-xs text-text-muted">Try our indie dice roll to launch a totally random hidden game from the archive.</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" className="px-3 py-1.5 rounded text-xs font-semibold bg-page border border-border-theme hover:border-brand-red cursor-pointer">
                    View Something Random
                  </button>
                  <button type="button" className="px-3 py-1.5 rounded text-xs font-bold bg-brand-red text-white hover:opacity-90 cursor-pointer">
                    Browse All 14,000+ Games
                  </button>
                </div>
              </section>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-5">
              {/* Developer Logs widget */}
              <div className="bg-card border border-border-theme rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Developer Logs</h2>
                  <Link
                    to="/devlogs"
                    className="px-2 py-0.5 text-[11px] font-semibold rounded bg-page border border-border-theme hover:border-brand-red"
                  >
                    View all
                  </Link>
                </div>

                <div className="space-y-3 divide-y divide-border-theme">
                  <div className="pt-1">
                    <h3 className="text-xs font-bold">How we shrank Forbidden Solitaire to run in 64MB of RAM</h3>
                    <p className="text-[11px] text-text-muted mt-1">Deep dive into custom asset packing, texture atlasing, and our bespoke WebAssembly engine.</p>
                    <p className="text-[11px] text-text-muted mt-1">by @CinderVessel · 2 hours ago</p>
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xs font-bold">Designing tactile audio for Cozy Coco Catcher</h3>
                    <p className="text-[11px] text-text-muted mt-1">Synthesizing acoustic xylophones with modular synth patches to achieve true cozy satisfaction.</p>
                    <p className="text-[11px] text-text-muted mt-1">by @TropicalPixel · 1 day ago</p>
                  </div>
                  <div className="pt-3">
                    <h3 className="text-xs font-bold">Postmortem: 72 hours of coffee and pixel shaders in GBJAM</h3>
                    <p className="text-[11px] text-text-muted mt-1">What went right, what completely shattered, and why we will definitely do it again next month.</p>
                    <p className="text-[11px] text-text-muted mt-1">by @RetroWren · 3 days ago</p>
                  </div>
                </div>

                <Link
                  to="/devlogs"
                  className="block w-full text-center py-2 rounded text-xs font-semibold bg-page border border-border-theme hover:border-brand-red"
                >
                  Write a Devlog Post
                </Link>
              </div>

              {/* Download by Platform */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-3">Download by Platform</h2>
                <ul className="space-y-2 text-xs">
                  {PLATFORMS.map((p) => (
                    <li key={p.name} className="flex items-center justify-between">
                      <span className="hover:text-brand-red cursor-pointer">{p.name}</span>
                      <span className="text-text-muted">{p.count}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Publish on GurungHub */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-1">Publish on GurungHub</h2>
                <p className="text-xs text-text-muted mb-3">
                  Keep up to 100% of your earnings with &quot;Pay What You Want&quot; pricing, community message boards, and instant devlog updates.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenAuth?.('register')}
                  className="w-full py-2 rounded text-xs font-bold bg-page border border-border-theme hover:border-brand-red cursor-pointer"
                >
                  Create Creator Account
                </button>
              </div>

              {/* Trending Taxonomy */}
              <div className="bg-card border border-border-theme rounded-lg p-4">
                <h2 className="text-base font-bold mb-3">Trending Taxonomy</h2>
                <div className="flex flex-wrap gap-1.5">
                  {TAXONOMY.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 text-[11px] rounded bg-page border border-border-theme hover:border-brand-red cursor-pointer"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
