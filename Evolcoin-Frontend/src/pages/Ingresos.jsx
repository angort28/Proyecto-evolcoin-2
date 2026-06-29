import { useState } from "react";
import "../styles/ingresos.css";

function Ingresos() {

  const [concepto, setConcepto] = useState("");
  const [valor, setValor] = useState("");
  const [fecha, setFecha] = useState("");

  const guardarIngreso = async () => {

    const ingreso = {
      concepto,
      valor,
      fecha
    };

    const respuesta = await fetch("http://localhost:8080/ingresos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(ingreso)
    });

    if (respuesta.ok) {
      alert("✅ Ingreso guardado correctamente");

      setConcepto("");
      setValor("");
      setFecha("");
    } else {
      alert("❌ Error al guardar");
    }
  };

  return (
    <div className="ingresos">

      <h1>💰 Ingresos</h1>

      <p>Aquí podrás registrar todos los ingresos de dinero.</p>

      <div className="ingresos-card">

        <input
          type="text"
          placeholder="Concepto"
          value={concepto}
          onChange={(e) => setConcepto(e.target.value)}
        />

        <input
          type="number"
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button onClick={guardarIngreso}>
          Guardar ingreso
        </button>

      </div>

    </div>
  );
}

export default Ingresos;
