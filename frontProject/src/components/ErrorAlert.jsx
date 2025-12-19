export function ErrorAlert({ error }) {
  if (!error) return null;
  if (error.validationErrors) {
    return (
      <div style={{ color: "red" }}>
        <ul>
          {Object.entries(error.validationErrors).map(([field, message]) => (
            <li key={field}>
              <strong>{field}:</strong> {message}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div style={{ color: "red" }}>
      <p>{typeof error === "string" ? error : error.message}</p>
    </div>
  );
}
