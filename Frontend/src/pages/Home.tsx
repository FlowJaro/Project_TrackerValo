import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>VALO TRACKER</h2>

        <div 
        className="signin-button"
        onClick={() => navigate("/login")}
        >
        <img src="/login.png" alt="login" className="icon" />
        <span className="tooltip">Sign In</span>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>VALORANT STATS</h1>
        <p>Consulta estadísticas de jugadores y rankings</p>
      </section>

      {/* TOP PLAYERS */}
      <section className="players">

        <div className="card">
          <h3>#1 TenZ</h3>
          <p>KDA: 1.45</p>
        </div>

        <div className="card">
          <h3>#2 Derke</h3>
          <p>KDA: 1.39</p>
        </div>

        <div className="card">
          <h3>#3 Aspas</h3>
          <p>KDA: 1.37</p>
        </div>

      </section>

    </div>
  );
}

export default Home;