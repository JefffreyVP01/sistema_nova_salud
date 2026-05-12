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
import Usuarios from './pages/Usuarios';
import Clientes from './pages/Clientes';
import DetalleVenta from './pages/DetalleVenta';
import ProtectedRoute from './routes/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// Componente para proteger por Roles (Admin = 1)
const ProtectedByRole = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!allowedRoles.includes(user?.id_rol)) {
    return <Navigate to="/ventas" />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas bajo el DashboardLayout */}
        <Route element={<ProtectedRoute />}> 
          <Route path="/" element={<DashboardLayout />}>
            
            {/* Redirección inicial: Si entran a "/" los manda a "/ventas" */}
            <Route index element={<Navigate to="/ventas" />} />

            {/* Accesibles por Admin, Vendedor y Almacenero */}
            <Route path="ventas" element={<Ventas />} />
            {/* Nota: id_venta coincide con tu campo de DB */}
            <Route path="detalle_venta/:id_venta" element={<DetalleVenta />} /> 
            <Route path="inventario" element={<Inventario />} />
            <Route path="clientes" element={<Clientes />} />

            {/* Sección de Mantenimiento: Solo Admin (id_rol: 1) */}
            <Route path="metodo_pago" element={
              <ProtectedByRole allowedRoles={[1]}><MetodoPago /></ProtectedByRole>
            } />
            <Route path="categorias" element={
              <ProtectedByRole allowedRoles={[1]}><Categorias /></ProtectedByRole>
            } />
            <Route path="roles" element={
              <ProtectedByRole allowedRoles={[1]}><Roles /></ProtectedByRole>
            } />
            <Route path="tipo_documento" element={
              <ProtectedByRole allowedRoles={[1]}><TipoDocumento /></ProtectedByRole>
            } />
            <Route path="usuarios" element={
              <ProtectedByRole allowedRoles={[1]}><Usuarios /></ProtectedByRole>
            } />
          </Route>
        </Route>

        {/* Captura cualquier otra ruta y manda al login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;