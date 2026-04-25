import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className="layout">

      <aside className="sidebar">
        <h2>VALO TRACKER</h2>

        <nav>
          <p>Dashboard</p>
          <p>Players</p>
          <p>Stats</p>
        </nav>
      </aside>

      <main className="content">
        <Outlet />
      </main>

    </div>
  );
}

export default AppLayout;