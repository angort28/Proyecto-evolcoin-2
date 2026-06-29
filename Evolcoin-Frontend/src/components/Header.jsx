import angie from "../assets/angie.png";

function Header() {
  return (
    <header className="header">

      <div>
        <h1>¡Hola Angie! 👋</h1>
        <p>Bienvenida nuevamente a Evolcoin.</p>
      </div>

      <div className="user-profile">
       <img
    src={angie}
    alt="Angie Ortiz"
/>

        <div>
          <h3>Angie Ortiz</h3>
          <span>Administrador</span>
        </div>
      </div>

    </header>
  );
}

export default Header;