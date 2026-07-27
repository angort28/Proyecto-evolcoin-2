import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboardLayout";
import Ingresos from "./pages/Ingresos";
import Gastos from "./pages/Gastos";
import Reportes from "./pages/Reportes";
import Perfil from "./pages/Perfil";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Navigate to="/login" />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Layout principal */}
      <Route element={<DashboardLayout />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/ingresos"
          element={<Ingresos />}
        />

        <Route
          path="/gastos"
          element={<Gastos />}
        />

        <Route
          path="/reportes"
          element={<Reportes />}
        />

        <Route
          path="/perfil"
          element={<Perfil />}
        />

      </Route>

    </Routes>
  );
}

export default App;