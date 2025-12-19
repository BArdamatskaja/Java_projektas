import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProjectCreatePage } from "./pages/ProjectCreatePage";
import { ProjectDetailsPage } from "./pages/ProjectDetailsPage";
import { ProjectEditPage } from "./pages/ProjectEditPage";
import { ProjectListPage } from "./pages/ProjectListPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<Navigate to="/projects" />}
        />
        <Route
          path="/projects"
          element={<ProjectListPage />}
        />
        <Route
          path="/projects/new"
          element={<ProjectCreatePage />}
        />
        <Route
          path="/projects/:id"
          element={<ProjectDetailsPage />}
        />
        <Route
          path="/projects/:id/edit"
          element={<ProjectEditPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;
