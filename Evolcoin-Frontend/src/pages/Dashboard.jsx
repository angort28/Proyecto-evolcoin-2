import { useEffect, useState } from "react";
import "../styles/dashboard.css";
import "../styles/reportes.css";
import Estadisticas from "../components/Estadisticas";
import StatCard from "../components/StatCard";

function Dashboard() {

    const [ingresos, setIngresos] = useState([]);
    const [gastos, setGastos] = useState([]);

    useEffect(() => {
        cargarIngresos();
        cargarGastos();
    }, []);

    const cargarIngresos = async () => {
        const respuesta = await fetch("http://localhost:8080/ingresos");
        const datos = await respuesta.json();
        setIngresos(datos);
    };

    const cargarGastos = async () => {
        const respuesta = await fetch("http://localhost:8080/gastos");
        const datos = await respuesta.json();
        setGastos(datos);
    };

    const eliminarMovimiento = async (movimiento) => {

        const confirmar = window.confirm(
            `¿Seguro que deseas eliminar "${movimiento.concepto}"?`
        );

        if (!confirmar) return;

        const url =
            movimiento.tipo === "Ingreso"
                ? `http://localhost:8080/ingresos/${movimiento.id}`
                : `http://localhost:8080/gastos/${movimiento.id}`;

        try {

            const respuesta = await fetch(url, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                alert("❌ Error al eliminar.");
                return;
            }

            alert("✅ Movimiento eliminado correctamente");

            cargarIngresos();
            cargarGastos();

        } catch (error) {

            console.error(error);
            alert("❌ Error de conexión.");

        }

    };

    const totalIngresos = ingresos.reduce(
        (suma, ingreso) => suma + ingreso.valor,
        0
    );

    const totalGastos = gastos.reduce(
        (suma, gasto) => suma + gasto.valor,
        0
    );

    const saldo = totalIngresos - totalGastos;

    const movimientos = [
        ...ingresos.map(i => ({
            ...i,
            tipo: "Ingreso"
        })),
        ...gastos.map(g => ({
            ...g,
            tipo: "Gasto"
        }))
    ].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    return (
        <>

            <div className="cards">

                <StatCard
                    titulo="Saldo Total"
                    valor={`$${saldo.toLocaleString()}`}
                />

                <StatCard
                    titulo="Ingresos"
                    valor={`$${totalIngresos.toLocaleString()}`}
                />

                <StatCard
                    titulo="Gastos"
                    valor={`$${totalGastos.toLocaleString()}`}
                />

            </div>

            <div className="dashboard-grid">

                <div className="ingresos-card">

                    <h2>📋 Últimos movimientos</h2>

                    <div className="tabla-container">

                        <table className="tabla-reportes">

                            <thead>

                                <tr>
                                    <th>Tipo</th>
                                    <th>Concepto</th>
                                    <th>Valor</th>
                                    <th>Fecha</th>
                                    <th>Acciones</th>
                                </tr>

                            </thead>

                            <tbody>

                                {movimientos.map((m) => (

                                    <tr key={`${m.tipo}-${m.id}`}>

                                        <td>
                                            {m.tipo === "Ingreso"
                                                ? "🟢 Ingreso"
                                                : "🔴 Gasto"}
                                        </td>

                                        <td>{m.concepto}</td>

                                        <td>
                                            ${m.valor.toLocaleString()}
                                        </td>

                                        <td>{m.fecha}</td>

                                        <td>

                                            <button
                                                className="btn-eliminar"
                                                onClick={() => eliminarMovimiento(m)}
                                                title="Eliminar movimiento"
                                            >
                                                🗑️
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

                <Estadisticas
                    ingresos={ingresos}
                    gastos={gastos}
                />

            </div>

        </>
    );
}

export default Dashboard;