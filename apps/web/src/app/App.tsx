import { Navigate, Route, Routes } from "react-router-dom";

import { ErrorState } from "../components/feedback/ErrorState";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { RepositoriesPage } from "../features/repositories/RepositoriesPage";
import { AppShell } from "./AppShell";

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate replace to="/dashboard" />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="repositories" element={<RepositoriesPage />} />
        <Route
          path="*"
          element={
            <ErrorState
              title="Page not found"
              message="The page you requested does not exist in RepoIQ."
            />
          }
        />
      </Route>
    </Routes>
  );
}
