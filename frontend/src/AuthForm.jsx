import { useState } from "react";
import { api } from "./api";
import PasswordInput from "./PasswordInput";

export default function AuthForm({ endpoint, title, fields, onDone, children }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    try {
      const data = await api(endpoint, values);
      onDone(data.username);
    } catch (err) {
      setErrors(err instanceof Error ? { __all__: ["Can't reach the server."] } : err);
    }
  }

  return (
    <main className="card">
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        {errors.__all__ && <p className="error">{errors.__all__.join(" ")}</p>}
        {fields.map(([name, label, type]) => (
          <label key={name}>
            {label}
            {type === "password" ? (
  <PasswordInput
    required
    value={values[name] ?? ""}
    onChange={(e) => setValues({ ...values, [name]: e.target.value })}
  />
) : (
  <input
    type={type}
    required
    value={values[name] ?? ""}
    onChange={(e) => setValues({ ...values, [name]: e.target.value })}
  />
)}
            {errors[name] && <span className="error">{errors[name].join(" ")}</span>}
          </label>
        ))}
        <button type="submit">{title}</button>
      </form>
      <p className="switch">{children}</p>
    </main>
  );
}