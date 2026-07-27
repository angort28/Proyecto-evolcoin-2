import { useEffect, useState } from "react";
import "../styles/reportes.css";

function Reportes() {

    const [ingresos, setIngresos] = useState([]);
    const [gastos, setGastos] = useState([]);

    useEffect(() => {
        cargarIngresos();
        cargarGastos();
    }, []);

    const cargarIngresos = async () => {
        try {
            const respuesta = await fetch("http://localhost:8080/ingresos");
            const datos = await respuesta.json();
            setIngresos(datos);
        } catch (error) {
            console.error(error);
        }
    };

    const cargarGastos = async () => {
        try {
            const respuesta = await fetch("http://localhost:8080/gastos");
            const datos = await respuesta.json();
            setGastos(datos);
        } catch (error) {
            console.error(error);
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

    return (
        <div className="ingresos">

            <h1>📊 Reportes</h1>

            <div className="cards">

                <div className="card">
                    <h3>Total ingresos</h3>
                    <h2>${totalIngresos.toLocaleString()}</h2>
                </div>

                <div className="card">
                    <h3>Total gastos</h3>
                    <h2>${totalGastos.toLocaleString()}</h2>
                </div>

                <div className="card">
                    <h3>Saldo disponible</h3>
                    <h2>${saldo.toLocaleString()}</h2>
                </div>

            </div>

            <div className="ingresos-card">

                <h2>📋 Últimos movimientos</h2>

                <table className="tabla-reportes">

                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>Concepto</th>
                            <th>Valor</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>

                    <tbody>

                        {ingresos.map((ingreso) => (
                            <tr key={"i" + ingreso.id}>
                                <td>🟢 Ingreso</td>
                                <td>{ingreso.concepto}</td>
                                <td>${ingreso.valor.toLocaleString()}</td>
                                <td>{ingreso.fecha}</td>
                            </tr>
                        ))}

                        {gastos.map((gasto) => (
                            <tr key={"g" + gasto.id}>
                                <td>🔴 Gasto</td>
                                <td>{gasto.concepto}</td>
                                <td>${gasto.valor.toLocaleString()}</td>
                                <td>{gasto.fecha}</td>
                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Reportes;