import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./auth/Login";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import PlayerProfile from "./pages/PlayerProfile";

import AppLayout from "./layouts/AppLayout";

function App() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <Routes>

      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* PLAYER PROFILE */}
      <Route path="/player/:nickname" element={<PlayerProfile />} />

      {/* DASHBOARD PRIVADO */}
      <Route element={user ? <AppLayout /> : <Navigate to="/login" />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

      </Route>

      {/* REDIRECCIÓN */}
      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}

export default App;