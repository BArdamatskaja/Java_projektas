import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getProjectById, updateProject } from "../api/projectsApi";
import { ProjectForm } from "../components/ProjectForm";
import { ErrorAlert } from "../components/ErrorAlert";

export function ProjectEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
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
        setInitialValues({
          name: data.name,
          description: data.description,
          status: data.status,
        });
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

  const handleSubmit = async (values) => {
    setLoading(true);
    setError(null);

    try {
      await updateProject(id, values);
      navigate(`/projects/${id}`);
    } catch (err) {
      if (err.response?.data) {
        setError(err.response.data);
      } else {
        setError({ message: "Failed to update project" });
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading && !initialValues) return <p>Loading...</p>;
  if (notFound) {
    return <p>Project not found</p>;
  }

  return (
    <>
      <h1 className="text-[#CAC4CE] text-2xl mx-auto p-4">Edit project</h1>
      <div className="border-2 mt-2 bg-[#CAC4CE] p-2">
        <ErrorAlert error={error} />

        {initialValues && (
          <ProjectForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitLabel="Update"
            loading={loading}
          />
        )}
      </div>
    </>
  );
}
