import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const DEFAULT_DASHBOARD = {
  kpis: [
    { key: 'active_players', label: 'Active players', value: '12,486', delta: '12.8% vs. previous 7 days', trend: 'up' },
    { key: 'published_games', label: 'Published games', value: '1,284', delta: '3.4% vs. previous 7 days', trend: 'up' },
    { key: 'pending_submissions', label: 'Pending submissions', value: '18', delta: '5 waiting over 24 hours', trend: 'neutral' },
    { key: 'open_reports', label: 'Open reports', value: '7', delta: '2 high priority', trend: 'alert' },
  ],
  activity: [
    { date: 'Dec 17', activePlayers: 1520, newSignups: 380 },
    { date: 'Dec 18', activePlayers: 1760, newSignups: 450 },
    { date: 'Dec 19', activePlayers: 1650, newSignups: 430 },
    { date: 'Dec 20', activePlayers: 2260, newSignups: 640 },
    { date: 'Dec 21', activePlayers: 2100, newSignups: 660 },
    { date: 'Dec 22', activePlayers: 2640, newSignups: 830 },
    { date: 'Dec 23', activePlayers: 2820, newSignups: 890 },
  ],
  needsAttention: [
    { id: 'submissions', title: 'Game submissions', subtitle: '5 waiting over 24 hours', count: 18, tone: 'amber', path: '/admin/submissions' },
    { id: 'reports', title: 'Community reports', subtitle: '2 flagged as high priority', count: 7, tone: 'red', path: '/admin/reports' },
    { id: 'verifications', title: 'Creator verifications', subtitle: 'Oldest request: 2 days ago', count: 3, tone: 'slate', path: '/admin/users' },
  ],
  submissions: [
    { id: 1, game: 'Cozy Coco Catcher', studio: 'TropicalPixel', type: 'Update', received: 'Dec 23', status: 'New', thumbnail: 'https://placehold.co/96x64/164e63/fbbf24?text=Coco' },
    { id: 2, game: 'Forbidden Solitaire', studio: 'CinderVessel Studios', type: 'Update', received: 'Dec 22', status: 'In review', thumbnail: 'https://placehold.co/96x64/1e1b4b/f43f5e?text=Solitaire' },
    { id: 3, game: 'About Time!', studio: 'About Time Studio', type: 'Update', received: 'Dec 22', status: 'Changes needed', thumbnail: 'https://placehold.co/96x64/312e81/38bdf8?text=Time' },
    { id: 4, game: 'Good Folk Cafe', studio: 'Good Folk Studio', type: 'Page update', received: 'Dec 21', status: 'In review', thumbnail: 'https://placehold.co/96x64/451a03/d97706?text=Cafe' },
  ],
  totalSubmissions: 18,
  reports: [
    { id: 1, title: 'Abusive language', context: 'Comment · Cozy Coco Catcher', priority: 'High' },
    { id: 2, title: 'Spam link', context: 'Forum post · Community', priority: 'High' },
    { id: 3, title: 'Off-topic review', context: 'Review · Good Folk Cafe', priority: 'Medium' },
    { id: 4, title: 'Incorrect content tag', context: 'Game page · About Time!', priority: 'Low' },
  ],
};

const WORKSPACE_ITEMS = [
  { label: 'Overview', icon: 'grid', path: '/admin/dashboard' },
  { label: 'Game submissions', icon: 'gamepad', path: '/admin/submissions' },
  { label: 'Users', icon: 'users', path: '/admin/users' },
  { label: 'Reports', icon: 'flag', path: '/admin/reports' },
  { label: 'Game jams', icon: 'trophy', path: '/admin/jams' },
];

const AUDIT_ITEM = { label: 'Audit log', icon: 'audit', path: '/admin/audit-log' };

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function PlayerActivityChart({ data }) {
  const width = 620;
  const height = 210;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 14;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxVal = 3000;

  const toPoints = (key) =>
    data.map((d, i) => ({
      x: padLeft + (i * chartW) / Math.max(1, data.length - 1),
      y: padTop + chartH - (Math.min(maxVal, d[key]) / maxVal) * chartH,
    }));

  const activePts = toPoints('activePlayers');
  const signupPts = toPoints('newSignups');
  const activePath = buildSmoothPath(activePts);
  const signupPath = buildSmoothPath(signupPts);
  const areaPath = `${activePath} L ${activePts[activePts.length - 1].x} ${padTop + chartH} L ${activePts[0].x} ${padTop + chartH} Z`;

  const yTicks = [
    { label: '3k', val: 3000 },
    { label: '2k', val: 2000 },
    { label: '1k', val: 1000 },
    { label: '0', val: 0 },
  ];

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="activeAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b91c1c" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#b91c1c" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {yTicks.map((t) => {
          const y = padTop + chartH - (t.val / maxVal) * chartH;
          return (
            <g key={t.label}>
              <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#f1f5f9" strokeWidth="1" />
              <text x={padLeft - 10} y={y + 4} textAnchor="end" className="fill-gray-400 text-[11px]">
                {t.label}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill="url(#activeAreaGrad)" />
        <path d={activePath} fill="none" stroke="#991b1b" strokeWidth="2.2" strokeLinecap="round" />
        <path d={signupPath} fill="none" stroke="#475569" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />

        {data.map((d, i) => {
          const x = padLeft + (i * chartW) / Math.max(1, data.length - 1);
          return (
            <text key={d.date} x={x} y={height - 6} textAnchor="middle" className="fill-gray-400 text-[11px]">
              {d.date}
            </text>
          );
        })}
      </svg>

      <div className="mt-2 flex items-center gap-5 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
          Active players
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#475569]" />
          New signups
        </span>
      </div>
    </div>
  );
}

function KpiIcon({ type }) {
  if (type === 'active_players') {
    return (
      <div className="w-8 h-8 rounded-md bg-gray-100 text-gray-500 flex items-center justify-center">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
    );
  }
  if (type === 'published_games') {
    return (
      <div className="w-8 h-8 rounded-md bg-gray-100 text-gray-500 flex items-center justify-center">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
    );
  }
  if (type === 'pending_submissions') {
    return (
      <div className="w-8 h-8 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-md bg-red-50 text-[#b91c1c] flex items-center justify-center">
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
      </svg>
    </div>
  );
}

const STATUS_STYLES = {
  New: 'bg-amber-50 text-amber-700 border-amber-200/70',
  'In review': 'bg-slate-100 text-slate-600 border-slate-200/80',
  'Changes needed': 'bg-red-50 text-[#b91c1c] border-red-200/70',
};

const PRIORITY_STYLES = {
  High: 'bg-red-50 text-[#b91c1c]',
  Medium: 'bg-amber-50 text-amber-700',
  Low: 'bg-slate-100 text-slate-600',
};

export default function AdminPage({ onBack }) {
  const { user, token, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(DEFAULT_DASHBOARD);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const allNavItems = [...WORKSPACE_ITEMS, AUDIT_ITEM];
  const currentItem = allNavItems.find((item) => location.pathname === item.path) || WORKSPACE_ITEMS[0];
  const activeNav = currentItem.label;

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetch(`${API_URL}/admin`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.dashboard) {
          setDashboard(data.dashboard);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleExport = () => {
    const rows = [
      ['Metric', 'Value', 'Delta'],
      ...dashboard.kpis.map((k) => [k.label, k.value, k.delta]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gurunghub-admin-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderNavIcon = (icon) => {
    switch (icon) {
      case 'grid':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        );
      case 'gamepad':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'users':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
      case 'flag':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2z" />
          </svg>
        );
      case 'trophy':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V5H7v7zm10-5h2a2 2 0 010 4h-2M7 7H5a2 2 0 000 4h2" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 flex flex-col font-sans">
      {/* Top Header */}
      <header className="h-14 bg-white border-b border-gray-200 px-5 flex items-center justify-between shrink-0 sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-[#b91c1c] text-white flex items-center justify-center shadow-xs">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 8a4 4 0 00-4 4v3a3 3 0 005.12 2.12L9 15h6l1.88 2.12A3 3 0 0022 15v-3a4 4 0 00-4-4H6zm2 3h2v2H8v-2zm7.5-.5a1 1 0 110 2 1 1 0 010-2zm2 2a1 1 0 110 2 1 1 0 010-2z" />
            </svg>
          </div>
          <span className="font-bold text-[15px] tracking-tight text-gray-900">GurungHub</span>
          <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded bg-red-50 text-[#b91c1c] border border-red-100">
            ADMIN
          </span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setAccountMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 text-xs font-medium text-gray-700 hover:text-gray-900 px-2.5 py-1.5 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <span className="w-6 h-6 rounded-md border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-500">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            <span>{user?.name || 'Admin account'}</span>
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {accountMenuOpen && (
            <div className="absolute right-0 mt-1.5 w-48 rounded-lg bg-white border border-gray-200 shadow-lg py-1.5 z-40">
              <div className="px-3 py-1.5 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-900 truncate">{user?.name}</p>
                <p className="text-[11px] text-gray-500 truncate">{user?.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAccountMenuOpen(false);
                  onBack();
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Back to GurungHub
              </button>
              <button
                type="button"
                onClick={async () => {
                  setAccountMenuOpen(false);
                  await logout();
                  onBack();
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#b91c1c] hover:bg-red-50 cursor-pointer"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Left Sidebar */}
        <aside className="w-56 bg-white border-r border-gray-200 flex flex-col justify-between p-3.5 shrink-0 hidden md:flex">
          <div className="space-y-6">
            <div>
              <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                WORKSPACE
              </p>
              <nav className="space-y-0.5">
                {WORKSPACE_ITEMS.map((item) => {
                  const active = activeNav === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-red-50 text-[#b91c1c] font-semibold'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className={active ? 'text-[#b91c1c]' : 'text-gray-400'}>
                        {renderNavIcon(item.icon)}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                SYSTEM
              </p>
              <button
                type="button"
                onClick={() => navigate(AUDIT_ITEM.path)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeNav === AUDIT_ITEM.label
                    ? 'bg-red-50 text-[#b91c1c] font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className={activeNav === AUDIT_ITEM.label ? 'text-[#b91c1c]' : 'text-gray-400'}>
                  {renderNavIcon('audit')}
                </span>
                <span>{AUDIT_ITEM.label}</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>Back to GurungHub</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Breadcrumb + Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">
                  Admin <span className="mx-1">/</span> <span className="text-gray-600 font-medium">{activeNav}</span>
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                  {activeNav === 'Overview' ? 'Admin Dashboard' : activeNav}
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Monitor platform activity, review submissions, and manage community reports.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-white border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50 shadow-2xs cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Last 7 days</span>
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#b91c1c] hover:bg-[#991b1b] text-white rounded-md shadow-2xs transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Export report</span>
                </button>
              </div>
            </div>

            {activeNav !== 'Overview' ? (
              <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
                <p className="text-sm font-semibold text-gray-800">{activeNav}</p>
                <p className="text-xs text-gray-500 mt-1">
                  This section is ready at <code className="text-gray-700">{location.pathname}</code>.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/admin/dashboard')}
                  className="mt-4 px-3 py-1.5 text-xs font-semibold text-[#b91c1c] bg-red-50 rounded-md hover:bg-red-100 cursor-pointer"
                >
                  Return to Overview
                </button>
              </div>
            ) : (
              <>
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {dashboard.kpis.map((kpi) => (
                    <div
                      key={kpi.key}
                      className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between shadow-2xs"
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-medium text-gray-500">{kpi.label}</span>
                        <KpiIcon type={kpi.key} />
                      </div>
                      <div className="mt-2">
                        <div className="text-2xl font-bold tracking-tight text-gray-900">{kpi.value}</div>
                        <p
                          className={`text-[11px] mt-1 font-medium flex items-center gap-1 ${
                            kpi.trend === 'up'
                              ? 'text-emerald-600'
                              : kpi.trend === 'alert'
                                ? 'text-[#b91c1c]'
                                : 'text-gray-500'
                          }`}
                        >
                          {kpi.trend === 'up' && <span>↗</span>}
                          <span>{kpi.delta}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Middle Row: Player Activity + Needs Attention */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5 shadow-2xs">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-sm font-bold text-gray-900">Player activity</h2>
                        <p className="text-xs text-gray-500">Daily active players and new signups</p>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 cursor-pointer"
                      >
                        <span>Daily</span>
                        <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                    <PlayerActivityChart data={dashboard.activity} />
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs flex flex-col">
                    <h2 className="text-sm font-bold text-gray-900">Needs attention</h2>
                    <p className="text-xs text-gray-500 mb-4">Start with the oldest or highest-priority items.</p>

                    <div className="space-y-2.5 flex-1">
                      {dashboard.needsAttention.map((item) => {
                        const iconBg =
                          item.tone === 'amber'
                            ? 'bg-amber-50 text-amber-600'
                            : item.tone === 'red'
                              ? 'bg-red-50 text-[#b91c1c]'
                              : 'bg-gray-100 text-gray-600';
                        const badgeStyle =
                          item.tone === 'red'
                            ? 'bg-red-50 text-[#b91c1c]'
                            : 'bg-gray-100 text-gray-700';

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => navigate(item.path)}
                            className="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200/80 hover:border-gray-300 hover:bg-gray-50/70 transition-colors text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${iconBg}`}>
                                {renderNavIcon(
                                  item.id === 'submissions' ? 'gamepad' : item.id === 'reports' ? 'flag' : 'users'
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-gray-900 truncate">{item.title}</p>
                                <p className="text-[11px] text-gray-500 truncate">{item.subtitle}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 ml-2">
                              <span className={`px-2 py-0.5 text-[11px] font-bold rounded ${badgeStyle}`}>
                                {item.count}
                              </span>
                              <span className="text-gray-400 text-xs">→</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Game Submissions + Recent Reports */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5 shadow-2xs">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-sm font-bold text-gray-900">Game submissions</h2>
                        <p className="text-xs text-gray-500">Latest items in the review queue.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('/admin/submissions')}
                        className="text-xs font-semibold text-[#b91c1c] hover:underline cursor-pointer"
                      >
                        View queue →
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            <th className="pb-2.5 pr-4">GAME</th>
                            <th className="pb-2.5 pr-4">SUBMISSION</th>
                            <th className="pb-2.5 pr-4">RECEIVED</th>
                            <th className="pb-2.5 pr-4">STATUS</th>
                            <th className="pb-2.5 text-right">ACTION</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs">
                          {dashboard.submissions.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50/70 transition-colors">
                              <td className="py-3 pr-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={row.thumbnail}
                                    alt={row.game}
                                    className="w-11 h-7 rounded object-cover border border-gray-200 shrink-0"
                                  />
                                  <div>
                                    <p className="font-semibold text-gray-900 leading-tight">{row.game}</p>
                                    <p className="text-[11px] text-gray-400">{row.studio}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">{row.type}</td>
                              <td className="py-3 pr-4 text-gray-500 whitespace-nowrap">{row.received}</td>
                              <td className="py-3 pr-4 whitespace-nowrap">
                                <span
                                  className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded-full border ${
                                    STATUS_STYLES[row.status] || 'bg-gray-100 text-gray-600 border-gray-200'
                                  }`}
                                >
                                  {row.status}
                                </span>
                              </td>
                              <td className="py-3 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => navigate('/admin/submissions')}
                                  className="text-xs font-semibold text-[#b91c1c] hover:underline cursor-pointer"
                                >
                                  Review
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p className="mt-3 pt-3 border-t border-gray-100 text-[11px] text-gray-400">
                      Showing {dashboard.submissions.length} of {dashboard.totalSubmissions} pending submissions
                    </p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-gray-900">Recent reports</h2>
                      <p className="text-xs text-gray-500 mb-3">Newest community flags and their priority.</p>

                      <div className="divide-y divide-gray-100">
                        {dashboard.reports.map((report) => (
                          <button
                            key={report.id}
                            type="button"
                            onClick={() => navigate('/admin/reports')}
                            className="w-full py-3 flex items-center justify-between text-left hover:bg-gray-50/70 -mx-2 px-2 rounded transition-colors cursor-pointer"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="text-xs font-semibold text-gray-900 truncate">{report.title}</p>
                              <p className="text-[11px] text-gray-400 truncate">{report.context}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                                  PRIORITY_STYLES[report.priority] || 'bg-gray-100 text-gray-600'
                                }`}
                              >
                                {report.priority}
                              </span>
                              <span className="text-gray-400 text-xs">›</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('/admin/reports')}
                      className="mt-3 pt-3 border-t border-gray-100 text-left text-xs font-semibold text-[#b91c1c] hover:underline cursor-pointer"
                    >
                      View all reports →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
