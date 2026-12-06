// Define las rutas principales y carga las vistas bajo demanda.
import { lazy } from 'react'
import { Routes, Route, useNavigate } from 'react-router'

import AppLayout from './layouts/AppLayout.jsx'

// Carga diferida de las pantallas
const Resumen = lazy(() => import('./views/Resumen.jsx'))
const Registrar = lazy(() => import('./views/Registrar.jsx'))
const Movimientos = lazy(() => import('./views/Movimientos.jsx'))
const Perfil = lazy(() => import('./views/Perfil.jsx'))
const ListaProductos = lazy(() => import('./views/ListaProductos.jsx'))
const DetalleProducto = lazy(() => import('./views/DetalleProducto.jsx'))
const NoEncontrado = lazy(() => import('./views/noencontrado.jsx'))

// Página no encontrada
function PaginaNoEncontrada() {
  const navigate = useNavigate()

  return (
    <NoEncontrado volverInicio={() => navigate('/')} />
  )
}

// Rutas principales
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Resumen />} />
        <Route path="/registrar" element={<Registrar />} />
        <Route path="/movimientos" element={<Movimientos />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/productos" element={<ListaProductos />} />
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  )
}
