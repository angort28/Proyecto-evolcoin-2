import { Outlet, NavLink } from "react-router-dom";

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

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            🏠 Dashboard
          </NavLink>

          <NavLink
            to="/ingresos"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            💰 Ingresos
          </NavLink>

          <NavLink
            to="/gastos"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            💸 Gastos
          </NavLink>

          <NavLink
            to="/reportes"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            📊 Reportes
          </NavLink>

          <NavLink
            to="/perfil"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            👤 Perfil
          </NavLink>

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