import { useState } from "react";
import "../styles/ingresos.css";

function Gastos() {

  const [concepto, setConcepto] = useState("");
  const [valor, setValor] = useState("");
  const [fecha, setFecha] = useState("");

  const guardarGasto = async () => {

    const gasto = {
      concepto,
      valor: Number(valor),
      fecha
    };

    console.log("Enviando:", gasto);

    try {

      const respuesta = await fetch("http://localhost:8080/gastos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(gasto)
      });

      console.log("Código:", respuesta.status);

      if (!respuesta.ok) {
        const error = await respuesta.text();
        console.log("Error del servidor:", error);
        alert("❌ Error al guardar el gasto");
        return;
      }

      const datos = await respuesta.json();

      console.log("Respuesta:", datos);

      alert("✅ Gasto guardado correctamente");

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

      <h1>💸 Gastos</h1>

      <p>Aquí podrás registrar todos los gastos de dinero.</p>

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

        <button onClick={guardarGasto}>
          Guardar gasto
        </button>

      </div>

    </div>
  );
}

export default Gastos;