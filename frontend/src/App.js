import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Inventario from './pages/Inventario';
import Ventas from './pages/Ventas';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta del Login sola, sin menús */}
        <Route path="/login" element={<Login />} />

        {/* Todas estas rutas van DENTRO del Dashboard (con el menú lateral) */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="inventario" element={<Inventario />} />
          <Route path="ventas" element={<Ventas />} />
          {/* Aquí irían las demás como clientes, staff, etc. */}
        </Route>

        {/* Si escriben cualquier otra cosa, mandarlos al login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;