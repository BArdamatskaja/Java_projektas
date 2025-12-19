import { useState } from "react";
import { useNavigate } from "react-router";
import { createProject } from "../api/projectsApi";
import { ProjectForm } from "../components/ProjectForm";
import { ErrorAlert } from "../components/ErrorAlert";

export function ProjectCreatePage() {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    name: "",
    description: "",
    status: "PLANNED",
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    setError(null);
    try {
      await createProject(values);
      navigate("/projects");
    } catch (err) {
      setError({ message: "Failed to create project" });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <h1 className="text-[#CAC4CE] text-2xl mx-auto p-4">Create project</h1>
      <div className="border-2 mt-2 bg-[#CAC4CE] p-2">
        <ErrorAlert error={error} />
        <ProjectForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitLabel="Create"
          loading={loading}
          error={null}
        />
      </div>
    </>
  );
}
