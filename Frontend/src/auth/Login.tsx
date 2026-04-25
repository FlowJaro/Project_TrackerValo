import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    })
      .then(res => {
        if (!res.ok) throw new Error("Credenciales inválidas");
        return res.json();
      })
      .then(data => {
        console.log("LOGIN OK", data);

        // 🔐 Guardar sesión
        localStorage.setItem("user", JSON.stringify(data));

        // 🚀 Redirigir
        window.location.href = "/dashboard";;
      })
      .catch(err => {
        alert(err.message);
      });
  };

 return (
  <div className="login-container">

    <div 
      className="back-button"
      onClick={() => navigate("/")}
    >
      <img src="/back.svg" alt="volver" className="icon" />
      <span className="tooltip">Volver</span>
    </div>

    <form onSubmit={handleSubmit} className="login-box">
      <h2>Iniciar Sesión</h2>

      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Ingresar</button>
    </form>
  </div>
);

}

export default Login;