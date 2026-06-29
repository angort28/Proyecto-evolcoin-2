import { Outlet } from "react-router-dom";

import logo from "../assets/logo-white.png";
import Header from "../components/Header";

import "../styles/dashboard.css";

function DashboardLayout() {
  return (
    <div className="dashboard">

      <aside className="sidebar">

        <div className="sidebar-logo">
          <img src={logo} alt="Evolcoin" />
        </div>

        <nav className="sidebar-menu">

          <a href="/dashboard" className="menu-link active">
            🏠 Dashboard
          </a>

          <a href="/ingresos" className="menu-link">
            💰 Ingresos
          </a>

          <a href="#">
            💸 Gastos
          </a>

          <a href="#">
            📊 Reportes
          </a>

          <a href="#">
            👤 Perfil
          </a>

        </nav>

      </aside>

      <main className="dashboard-content">

        <Header />

        <Outlet />

      </main>

    </div>
  );
}

export default DashboardLayout;