import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import './App.css';
import DashboardLayout from './layouts/DashboardLayout';
import Inventario from './pages/Inventario';
import Ventas from './pages/Ventas';
import MetodoPago from './pages/MetodoPago';
import Categorias from './pages/Categorias';
import Roles from './pages/Roles';
import TipoDocumento from './pages/TipoDocumento';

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
          <Route path="metodo_pago" element={<MetodoPago />} />
          <Route path="categorias" element={<Categorias />} />
          <Route path="roles" element={<Roles />} />
          <Route path="tipo_documento" element={<TipoDocumento />} />
          {/* Aquí irían las demás como clientes, staff, etc. */}
        </Route>

        {/* Si escriben cualquier otra cosa, mandarlos al login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;