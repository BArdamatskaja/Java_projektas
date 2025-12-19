import { useState } from "react";
import { deleteProject } from "../api/projectsApi";
import { Link } from "react-router-dom";

export function ProjectCard({ project, refresh }) {
  const { id, name, description, status, createdAt } = project;

  const [error, setError] = useState("");

  const handleSubmit = async () => {
    const confirmDelete = window.confirm(`Delete project?`);
    if (!confirmDelete) return;
    try {
      await deleteProject(id);
      if (refresh) refresh();
    } catch (err) {
      setError("Failed to delete project");
      console.log(err);
    }
  };

  return (
    <div className="border-2 mt-2 bg-[#CAC4CE] p-2">
      <h1 className="text-xl mb-1">{name}</h1>
      <h2>{status}</h2>
      <p className="mb-2">
        {description.length > 100
          ? description.slice(0, 100) + "..."
          : description}
      </p>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <Link
        to={`/projects/${id}`}
        className="border px-2 py-1.5 m-2 rounded-2xl bg-[#8D86C9]"
      >
        👓 View
      </Link>
      <Link
        to={`/projects/${id}/edit`}
        className="border px-2 py-1.5 m-2 rounded-2xl bg-[#725AC1]"
      >
        ✏ Edit
      </Link>
      <button
        onClick={handleSubmit}
        className="border px-2 py-1 mx-auto rounded-2xl bg-red-800"
      >
        ❌ Delete
      </button>
    </div>
  );
}
