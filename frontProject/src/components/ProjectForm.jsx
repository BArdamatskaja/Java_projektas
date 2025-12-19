import { useEffect, useState } from "react";

export function ProjectForm({
  initialValues,
  onSubmit,
  submitLabel,
  loading,
  error,
}) {
  const [values, setValues] = useState({
    name: "",
    description: "",
    status: "PLANNED",
  });
  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name || "",
        description: initialValues.description || "",
        status: initialValues.status || "PLANNED",
      });
    }
  }, [initialValues]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(values);
  };
  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 mx-auto"
      >
        <div className="flex flex-col gap-1">
          <label className="text-medium mx-1">Name</label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            className="border rounded px-3 py-2"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-medium mx-1">Description</label>
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            className="border rounded px-3 py-2"
            rows={5}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-medium mx-1">Status</label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          >
            <option value="PLANNED">PLANNED</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 px-4 py-2 bg-[#8D86C9] text-[#F7ECE1] rounded disabled:opacity-50"
        >
          {loading ? "Saving..." : submitLabel}
        </button>
      </form>
    </>
  );
}
