export default function AdminPage({ onBack }) {
  return (
    <div className="min-h-screen bg-page text-text-primary flex flex-col">
      <header className="h-12 flex items-center justify-between px-4 bg-header border-b border-border-theme">
        <span className="font-bold text-sm">GurungHub Admin</span>
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold px-3 py-1 rounded bg-card border border-border-theme hover:text-brand-red cursor-pointer"
        >
          Back to Store
        </button>
      </header>
      <main className="flex-1 p-8" />
    </div>
  );
}
