import { useState } from "react";
import "../styles/ingresos.css";

function Ingresos() {

  const [concepto, setConcepto] = useState("");
  const [valor, setValor] = useState("");
  const [fecha, setFecha] = useState("");

  const guardarIngreso = async () => {

    const ingreso = {
      concepto,
      valor: Number(valor),
      fecha
    };

    console.log("Enviando:", ingreso);

    try {

      const respuesta = await fetch("http://localhost:8080/ingresos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(ingreso)
      });

      console.log("Código:", respuesta.status);

      if (!respuesta.ok) {
        const error = await respuesta.text();
        console.log("Error del servidor:", error);
        alert("❌ Error del servidor");
        return;
      }

      const datos = await respuesta.json();

      console.log("Respuesta:", datos);

      alert("✅ Ingreso guardado correctamente");

      setConcepto("");
      setValor("");
      setFecha("");

    } catch (error) {

      console.error("Error completo:", error);
      alert("❌ " + error.message);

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