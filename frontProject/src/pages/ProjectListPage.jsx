import { ProjectCard } from "../components/ProjectCard";
import { getAllProjects } from "../api/projectsApi";
import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

export function ProjectListPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await getAllProjects();
      setProjects(data);
    } catch (err) {
      setError("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  if (loading) return <p className="text-2xl text-[#CAC4CE]">Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h1 className="text-[#CAC4CE] text-2xl mx-auto p-4">Projects list</h1>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          refresh={loadProjects}
        />
      ))}
    </div>
  );
}
