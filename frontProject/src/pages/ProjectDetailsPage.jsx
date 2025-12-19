import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { deleteProject, getProjectById } from "../api/projectsApi";
import { ErrorAlert } from "../components/ErrorAlert";
import { Link } from "react-router-dom";

export function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadProject = async () => {
      setLoading(true);
      setError(null);
      setNotFound(false);
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        } else if (err.response?.data) {
          setError(err.response.data);
        } else {
          setError({ message: "Failed to load project" });
        }
      } finally {
        setLoading(false);
      }
    };
    loadProject();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete project?");
    if (!confirmDelete) return;
    try {
      await deleteProject(id);
      navigate("/projects");
    } catch (err) {
      setError({ message: "Failed to delete project" });
    }
  };
  if (loading) return <p>Loading...</p>;
  if (notFound) {
    return <p>Project not found!</p>;
  }
  if (error) {
    return <ErrorAlert error={error} />;
  }
  if (!project) {
    return <p>No projects yet</p>;
  }
  return (
    <div className="border-2 mt-2 bg-[#CAC4CE] p-2">
      <h1 className="text-xl">{project.name}</h1>
      <p>
        <strong>Description:</strong> {project.description}
      </p>

      <p>
        <strong>Status:</strong> {project.status}
      </p>

      <p className="mb-5">
        <strong>Created at:</strong> {project.createdAt}
      </p>

      <Link
        to={`/projects/${project.id}/edit`}
        className="border px-2 py-1.5 m-2 rounded-2xl bg-[#725AC1]"
      >
        ✏ Edit
      </Link>

      <button
        onClick={handleDelete}
        className="border px-2 py-1 mx-auto rounded-2xl bg-red-800"
      >
        ❌ Delete
      </button>
    </div>
  );
}
