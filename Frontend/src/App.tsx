import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import AppLayout from "./layouts/AppLayout";

function App() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <Routes>

      {/* 🏠 NUEVO HOME */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route element={user ? <AppLayout /> : <Navigate to="/login" />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>

      {/* REDIRECCIÓN */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default App;