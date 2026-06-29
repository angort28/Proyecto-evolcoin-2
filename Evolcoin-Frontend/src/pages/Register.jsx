import Logo from "../components/Logo";
import Fox from "../components/Fox";
import "../styles/login.css";

function Register() {
  return (
    <div className="login-container">

      <div className="login-left">

        <Logo />

        <h1>Crea tu cuenta</h1>

        <p>
          Empieza a organizar tus finanzas y alcanza tus metas con Evolcoin.
        </p>

        <div className="fox-container">
          <Fox />
        </div>

      </div>

      <div className="login-right">

        <h2>Crear cuenta</h2>

        <input
          type="text"
          placeholder="Nombre completo"
        />

        <input
          type="email"
          placeholder="Correo electrónico"
        />

        <input
          type="password"
          placeholder="Contraseña"
        />

        <input
          type="password"
          placeholder="Confirmar contraseña"
        />

        <button>Crear cuenta</button>

        <footer className="login-footer">
          <p>© 2026 Evolcoin</p>
          <p>Diseñado y desarrollado con amor por <strong>Angie Ortiz</strong></p>
        </footer>

      </div>

    </div>
  );
}

export default Register;