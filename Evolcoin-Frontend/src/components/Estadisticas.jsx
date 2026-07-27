import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Cell,
    ResponsiveContainer
} from "recharts";

function Estadisticas({ ingresos, gastos }) {

    const totalIngresos = ingresos.reduce(
        (suma, ingreso) => suma + ingreso.valor,
        0
    );

    const totalGastos = gastos.reduce(
        (suma, gasto) => suma + gasto.valor,
        0
    );

    const datos = [

        {
            nombre: "Ingresos",
            valor: totalIngresos
        },

        {
            nombre: "Gastos",
            valor: totalGastos
        }
    ];

    const colores = [
        "#22c55e",
        "#ef4444"
    ];


    return (

        <div className="estadisticas-card">

            <h2>📊 Estadísticas</h2>

            <ResponsiveContainer
                width="100%"
                height={320}
            >

                <BarChart data={datos}>

                    <XAxis dataKey="nombre"/>

                    <YAxis/>

                    <Tooltip/>

                   <Bar dataKey="valor">

    {datos.map((item, index) => (

        <Cell
            key={index}
            fill={colores[index]}
        />

    ))}

</Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default Estadisticas;