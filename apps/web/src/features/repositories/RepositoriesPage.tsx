export function RepositoriesPage() {
  return (
    <section className="page" aria-labelledby="repositories-title">
      <div className="page__heading">
        <p className="eyebrow">Workspace</p>
        <h1 id="repositories-title">Repositories</h1>
        <p>Your connected repositories will be managed from this page.</p>
      </div>

      <div className="placeholder-card">
        <span className="placeholder-card__badge">Coming soon</span>
        <h2>No repositories yet</h2>
        <p>Repository connections and analysis controls will be introduced in a later phase.</p>
      </div>
    </section>
  );
}
