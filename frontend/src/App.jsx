import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { api } from "./api";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api("csrf").then((d) => setUser(d.username)).catch(() => {});
  }, []);

  return (
    <Routes>
      <Route path="/" element={user ? <Home user={user} onLogout={() => setUser(null)} /> : <Navigate to="/login" />} />
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login onDone={setUser} />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register onDone={setUser} />} />
    </Routes>
  );
}