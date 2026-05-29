import { useParams, useNavigate } from "react-router-dom";

function PlayerProfile() {

  const { nickname } = useParams();
  const navigate = useNavigate();

  const players: any = {
  tenz: {
    name: "TenZ",
    team: "Sentinels",
    rank: "Radiant",
    kda: "1.45",
    hs: "32%",
    adr: "164",
    winrate: "63%",
    matches: "420",
    agent: "Jett",

    clip: "https://www.youtube.com/watch?v=8c1NVvx2mNU",
    thumbnail: "https://img.youtube.com/vi/8c1NVvx2mNU/maxresdefault.jpg",

    favoriteAgents: ["Jett", "Raze", "Omen"],

    recentMatches: [
      { result: "Victory", score: "13-8", agent: "Jett", kda: "22/14/5" },
      { result: "Victory", score: "13-7", agent: "Jett", kda: "25/11/4" },
      { result: "Defeat", score: "11-13", agent: "Reyna", kda: "19/17/3" }
    ]
  },

  Keznit: {
    name: "KeznitdeuS",
    team: "ENVY",
    rank: "Radiant",
    kda: "1.21",
    hs: "23.1%",
    adr: "148",
    winrate: "58%",
    matches: "370",
    agent: "Neon",

    clip: "https://www.youtube.com/watch?v=SU_7GdtlAFk",
    thumbnail: "https://img.youtube.com/vi/SU_7GdtlAFk/maxresdefault.jpg",

    favoriteAgents: ["Neon", "Raze", "Jett"],

    recentMatches: [
      { result: "Defeat 0-2 vs Sentinels", ScorexMap: "Breeze: ENV 13-5 SEN, Lotus: SEN 13-7 ENV", agent: "Jett, Raze", kda: "28/28/6" },
      { result: "Defeat 2-1 vs Evil Geniuses", ScorexMap: "Ascent: EVG 12-14 ENV, Haven: ENV 14-16 EVG, Pearl: EVG 13-9 ENV", agent: "Waylay, Cypher,Neon", kda: "73/53/11" },
      { result: "Victory 2-1 vs Cloud9", ScorexMap: "Ascent: ENV 12-14 CL9, Breeze: CL9 8-13 ENV, Pearl: ENV 13-9 CL9", agent: "Waylay, Jett, Neon", kda: "61/49/12" }
    ]
  },

  aspas: {
    name: "Aspas",
    team: "MIBR",
    rank: "Radiant",
    kda: "1.37",
    hs: "26.5%",
    adr: "160.4",
    winrate: "65%",
    matches: "477",
    agent: "Jett",

    clip: "https://www.youtube.com/watch?v=YWeUQps-JIA",
    thumbnail: "https://img.youtube.com/vi/YWeUQps-JIA/maxresdefault.jpg",

    favoriteAgents: ["Jett", "Raze", "Reyna"],

    recentMatches: [
        { result: "Victory 3-0 vs Leviatan", ScorexMap: "Split: LEV 9-13 MIBR, Breeze: MIBR 13-7 LEV, Ascent: LEV 12-14 MIBR", agent: "Raze, Neon, Jett", kda: "57/48/16" },
        { result: "Victory 2-0 vs KRÜ Esports", ScorexMap: "Fracture: KRÜ 7-13 MIBR, Lotus: MIBR 13-7 KRÜ", agent: "Jett, Raze", kda: "43/25/7" },
        { result: "Defeat 0-2 100 Thieves", ScorexMap: "Fracture: MIBR 13-11 100T, Haven: 100T 13-7 MIBR", agent: "Jett", kda: "31/31/6" }
    ]
  }
};

  const player = players[nickname as keyof typeof players];

  if (!player) {
    return <h1>Player not found</h1>;
  }

  return (
    <div className="player-profile">

        <button
  className="back-home-button"
  onClick={() => navigate("/")}>
  ← Back to Home
</button>

      {/* BANNER */}
      <div className="player-banner">

        <div>
          <h1>{player.name}</h1>
          <p>{player.team}</p>
        </div>

        <div className="rank-box">
          {player.rank}
        </div>

      </div>

      {/* STATS */}
      <div className="player-stats">

        <div className="player-stat-card">
          <h3>KDA</h3>
          <p>{player.kda}</p>
        </div>

        <div className="player-stat-card">
          <h3>HS%</h3>
          <p>{player.hs}</p>
        </div>

        <div className="player-stat-card">
          <h3>Main Agent</h3>
          <p>{player.agent}</p>
        </div>

        <div className="player-stat-card">
            <h3>ADR</h3>
            <p>{player.adr}</p>
        </div>

        <div className="player-stat-card">
            <h3>Win Rate</h3>
            <p>{player.winrate}</p>
        </div>

        <div className="player-stat-card">
            <h3>Matches</h3>
            <p>{player.matches}</p>
        </div>

      </div>

        <div className="agents-section">

    <h2>Favorite Agents</h2>

    <div className="agents-grid">

        {player.favoriteAgents.map((agent: string) => (
        <div key={agent} className="agent-card">
            {agent}
        </div>
        ))}

    </div>

    </div>

    <div className="matches-section">

    <h2>Recent Matches</h2>

    {player.recentMatches.map((match: any, index: number) => (

        <div key={index} className="match-card">

        <span className={
            match.result === "Victory"
            ? "victory"
            : "defeat"
        }>
            {match.result}
        </span>

        <span>{match.score}</span>

        <span>{match.agent}</span>

        <span>{match.kda}</span>

        </div>

    ))}

    </div>

        {/* CLIP */}
    <div className="clip-section">

    <h2>Iconic Clip</h2>

    <div className="clip-card">

        <img
        src={player.thumbnail}
        alt={player.name}
        className="clip-thumbnail"
        />

        <a
        href={player.clip}
        target="_blank"
        rel="noopener noreferrer"
        className="watch-button"
        >
        ▶ Watch Clip
        </a>

    </div>
    </div>

    </div>
  );
}   

export default PlayerProfile;