import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";

function App() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <Routes>

      {/* 🏠 NUEVO HOME */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route 
        path="/dashboard" 
        element={
          user ? <Dashboard /> : <Navigate to="/login" />
        } 
      />

      {/* REDIRECCIÓN */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default App;