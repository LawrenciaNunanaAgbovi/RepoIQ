export function DashboardPage() {
  return (
    <section className="page" aria-labelledby="dashboard-title">
      <div className="page__heading">
        <p className="eyebrow">Overview</p>
        <h1 id="dashboard-title">Dashboard</h1>
        <p>Repository health and engineering insights will appear here.</p>
      </div>

      <div className="placeholder-card">
        <span className="placeholder-card__badge">Coming soon</span>
        <h2>Your intelligence workspace</h2>
        <p>
          This area will summarize analysis activity and surface the signals that need your
          attention.
        </p>
      </div>
    </section>
  );
}
