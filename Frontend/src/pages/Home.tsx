import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Home() {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = () => {

    const player = search.trim().toLowerCase();

    if (player === "tenz") {
      navigate("/player/tenz");
    }
    else if (player === "aspas") {
      navigate("/player/aspas");
    }
    else if (
      player === "keznit" ||
      player === "keznitdeus"
    ) {
      navigate("/player/Keznit");
    }
    else {
      alert("Player not found");
    }
  };

  return (
    <div className="home">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src="/videoplayback.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY OSCURO */}
      <div className="video-overlay"></div>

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

        <p>
          Consulta estadísticas de jugadores y rankings
        </p>

        {/* SEARCH BAR */}
        <div className="search-container">

          <input
            type="text"
            placeholder="Search Valorant Player..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button
            className="search-button"
            onClick={handleSearch}
          >
            Search
          </button>

        </div>

      </section>

      {/* TOP PLAYERS */}
      <section className="players">

        <div
          className="card"
          onClick={() => navigate("/player/tenz")}
        >
          <h3>#1 TenZ</h3>
          <p>KDA: 1.45</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/player/Keznit")}
        >
          <h3>#2 KeznitdeuS</h3>
          <p>KDA: 1.21</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/player/aspas")}
        >
          <h3>#3 Aspas</h3>
          <p>KDA: 1.37</p>
        </div>

      </section>

      {/* FOOTER */}

        <footer className="footer">

          <div className="footer-content">

            <h2>VALO TRACKER</h2>

            <p>
              Valorant Statistics Platform
            </p>

            <p>
              Inspired by Tracker.gg
            </p>

            <p>
              Developed by FLOWJARO
            </p>

            <p className="footer-copy">
              © 2026 All Rights Reserved
            </p>

          </div>

        </footer>

    </div>
  );
}

export default Home;