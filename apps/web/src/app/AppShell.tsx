import { Link, NavLink, Outlet } from "react-router-dom";

const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? "app-nav__link app-nav__link--active" : "app-nav__link";

export function AppShell() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="app-header">
        <Link className="brand" to="/dashboard" aria-label="RepoIQ dashboard">
          <span className="brand__mark" aria-hidden="true">
            R
          </span>
          <span>
            <span className="brand__name">RepoIQ</span>
            <span className="brand__tagline">Developer intelligence</span>
          </span>
        </Link>

        <nav className="app-nav" aria-label="Primary navigation">
          <NavLink className={getNavLinkClassName} to="/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={getNavLinkClassName} to="/repositories">
            Repositories
          </NavLink>
        </nav>
      </header>

      <main className="app-main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
