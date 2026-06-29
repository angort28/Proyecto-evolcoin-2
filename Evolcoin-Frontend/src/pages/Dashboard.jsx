import "../styles/dashboard.css";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <>

      <div className="cards">

        <StatCard
          titulo="Saldo Total"
          valor="$18.350.000"
        />

        <StatCard
          titulo="Ingresos"
          valor="$4.500.000"
        />

        <StatCard
          titulo="Gastos"
          valor="$1.200.000"
        />

      </div>

    </>
  );
}

export default Dashboard;