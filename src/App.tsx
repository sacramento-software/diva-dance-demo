import { Navigate, Route, Routes } from 'react-router-dom';
import { RequireRole } from './components/layout/RequireRole';
import { Toast } from './components/ui';
import { Home } from './pages/Home/Home';
import { Login } from './pages/Login';
import { ClienteLayout } from './pages/Cliente/ClienteLayout';
import { Inicio } from './pages/Cliente/Inicio';
import { Clases } from './pages/Cliente/Clases';
import { Comprar } from './pages/Cliente/Comprar';
import { Salones } from './pages/Cliente/Salones';
import { Historial } from './pages/Cliente/Historial';
import { Notificaciones } from './pages/Cliente/Notificaciones';
import { Perfil } from './pages/Cliente/Perfil';
import { ProfesoraLayout } from './pages/Profesora/ProfesoraLayout';
import { Semana } from './pages/Profesora/Semana';
import { Clase as ProfeClase } from './pages/Profesora/Clase';
import { Alumnas } from './pages/Profesora/Alumnas';
import { Notificaciones as ProfeNotif } from './pages/Profesora/Notificaciones';
import { Perfil as ProfePerfil } from './pages/Profesora/Perfil';
import { AdminLayout } from './pages/Admin/AdminLayout';
import { Dashboard } from './pages/Admin/Dashboard';
import { Planes } from './pages/Admin/Planes';
import { Salones as AdminSalones } from './pages/Admin/Salones';
import { Promociones } from './pages/Admin/Promociones';
import { ClasesRitmos } from './pages/Admin/ClasesRitmos';
import { Profesoras } from './pages/Admin/Profesoras';
import { Clientes } from './pages/Admin/Clientes';
import { Avisos } from './pages/Admin/Avisos';
import { Config } from './pages/Admin/Config';
import { Mas } from './pages/Admin/Mas';

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cliente" element={<RequireRole role="cliente" />}>
          <Route element={<ClienteLayout />}>
            <Route index element={<Inicio />} />
            <Route path="clases" element={<Clases />} />
            <Route path="comprar" element={<Comprar />} />
            <Route path="salones" element={<Salones />} />
            <Route path="historial" element={<Historial />} />
            <Route path="notificaciones" element={<Notificaciones />} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
        </Route>
        <Route path="/profesora" element={<RequireRole role="profesora" />}>
          <Route element={<ProfesoraLayout />}>
            <Route index element={<Semana />} />
            <Route path="clase/:id" element={<ProfeClase />} />
            <Route path="alumnas" element={<Alumnas />} />
            <Route path="notificaciones" element={<ProfeNotif />} />
            <Route path="perfil" element={<ProfePerfil />} />
          </Route>
        </Route>
        <Route path="/admin" element={<RequireRole role="admin" />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="clases" element={<ClasesRitmos />} />
            <Route path="profesoras" element={<Profesoras />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="planes" element={<Planes />} />
            <Route path="salones" element={<AdminSalones />} />
            <Route path="promociones" element={<Promociones />} />
            <Route path="avisos" element={<Avisos />} />
            <Route path="config" element={<Config />} />
            <Route path="mas" element={<Mas />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  );
}
