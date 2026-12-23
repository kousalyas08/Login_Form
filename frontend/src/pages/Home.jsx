import { api } from "../api";

export default function Home({ user, onLogout }) {
  return (
    <main className="card">
      <h1>Welcome, {user}</h1>
      <button onClick={() => api("logout", {}).then(onLogout)}>Log out</button>
    </main>
  );
}