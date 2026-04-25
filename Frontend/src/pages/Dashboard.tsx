import { useEffect, useState } from "react";
import CategoryForm from "../components/CategoryForm";
import CategoryCard from "../components/CategoryCard";

export type Category = {
  id_category: number;
  name: string;
};

function Dashboard() {

  const [categories, setCategories] = useState<Category[]>([]);

  const fetchCategories = async () => {
    const res = await fetch("http://localhost:8080/api/categories");
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (name: string) => {
    await fetch("http://localhost:8080/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    fetchCategories();
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:8080/api/categories/${id}`, {
      method: "DELETE"
    });

    fetchCategories();
  };

  const handleUpdate = async (id: number, name: string) => {
    await fetch(`http://localhost:8080/api/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    fetchCategories();
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
  <div className="dashboard">

    {/* HEADER PERFIL */}
    <div className="profile-banner">
      <div className="profile-info">
        <h2>FLOWJARO</h2>
        <p>Valorant Tracker</p>
      </div>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>

    {/* STATS */}
    <div className="stats-grid">
      <div className="stat-card">
        <h3>KDA</h3>
        <p>1.45</p>
      </div>

      <div className="stat-card">
        <h3>Win Rate</h3>
        <p>62%</p>
      </div>

      <div className="stat-card">
        <h3>Matches</h3>
        <p>120</p>
      </div>
    </div>

    {/* CATEGORÍAS */}
    <h2>Categorías</h2>

    <CategoryForm onCreate={handleCreate} />

    <div className="grid">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id_category}
            id={cat.id_category}
            name={cat.name}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
    </div>
);
}

export default Dashboard;