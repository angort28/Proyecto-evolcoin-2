import { useNavigate } from "react-router-dom";

import Logo from "../components/Logo";
import "../styles/login.css";
import Fox from "../components/Fox";
import "../styles/dashboard.css";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="login-container">

      <div className="login-left">

        <Logo />

        <h1>Bienvenido a Evolcoin</h1>

        <p>
          Organiza tus ingresos, controla tus gastos y toma mejores decisiones financieras desde una sola plataforma.
        </p>

        <div className="fox-container">
          <Fox />
        </div>

      </div>

      <div className="login-right">

        <h2>Iniciar sesión</h2>

        <input
          type="email"
          placeholder="Correo electrónico"
        />

        <input
          type="password"
          placeholder="Contraseña"
        />

        <button onClick={() => navigate("/dashboard")}>
          Ingresar
        </button>

        <footer className="login-footer">
          <p>© 2026 Evolcoin</p>
          <p>Diseñado y desarrollado con amor por <strong>Angie Ortiz</strong></p>
        </footer>

      </div>

    </div>
  );
}

export default Login;