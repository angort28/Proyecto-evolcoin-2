import "../styles/perfil.css";

function Perfil() {

    return (

        <div className="perfil">

            <div className="perfil-card">

                <img
                    src="https://i.pravatar.cc/200"
                    alt="Perfil"
                    className="perfil-foto"
                />

                <h2>Angie Ortiz</h2>

                <p className="rol">Administrador</p>

                <div className="perfil-form">

                    <label>Nombre</label>

                    <input
                        type="text"
                        defaultValue="Angie Ortiz"
                    />

                    <label>Correo</label>

                    <input
                        type="email"
                        defaultValue="angie@email.com"
                    />

                    <label>Teléfono</label>

                    <input
                        type="text"
                        defaultValue="3001234567"
                    />

                    <label>Nueva contraseña</label>

                    <input
                        type="password"
                        placeholder="********"
                    />

                    <label>Confirmar contraseña</label>

                    <input
                        type="password"
                        placeholder="********"
                    />

                    <button className="btn-guardar">
                        Guardar cambios
                    </button>

                    <button className="btn-salir">
                        Cerrar sesión
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Perfil;