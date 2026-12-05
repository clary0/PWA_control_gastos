import { Suspense } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router'

import AppHeader from '../components/shell/AppHeader.jsx'
import ViewErrorBoundary from '../components/shell/ViewErrorBoundary.jsx'
import useOnlineStatus from '../hooks/useOnlineStatus.js'
import AvisoActualizacion from '../components/AvisoActualizacion.jsx'

// Navegación inferior
function NavegacionInferior() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="shell-nav" aria-label="Navegación principal">
      <button
        type="button"
        className={location.pathname === '/' ? 'activo' : ''}
        aria-current={location.pathname === '/' ? 'page' : undefined}
        onClick={() => navigate('/')}
      >
        <span aria-hidden="true">📊</span>
        Resumen
      </button>

      <button
        type="button"
        className={location.pathname === '/registrar' ? 'activo' : ''}
        aria-current={location.pathname === '/registrar' ? 'page' : undefined}
        onClick={() => navigate('/registrar')}
      >
        <span aria-hidden="true">➕</span>
        Registrar
      </button>

      <button
        type="button"
        className={location.pathname === '/movimientos' ? 'activo' : ''}
        aria-current={location.pathname === '/movimientos' ? 'page' : undefined}
        onClick={() => navigate('/movimientos')}
      >
        <span aria-hidden="true">📋</span>
        Movimientos
      </button>

      <button
        type="button"
        className={location.pathname === '/perfil' ? 'activo' : ''}
        aria-current={location.pathname === '/perfil' ? 'page' : undefined}
        onClick={() => navigate('/perfil')}
      >
        <span aria-hidden="true">
          <i className="bi bi-person-circle"></i>
        </span>
        Perfil
      </button>
    </nav>
  )
}

// Pantalla de carga
function ViewSkeleton() {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border text-success" aria-hidden="true"></div>
      <p className="text-secondary mt-3 mb-0">
        Cargando sección...
      </p>
    </div>
  )
}

// Estructura general de la aplicación
export default function AppLayout() {
  const enLinea = useOnlineStatus()
  const location = useLocation()

  return (
    <div className="app-shell">

      <AppHeader enLinea={enLinea} />

      {!enLinea && (
        <div className="aviso-conexion" role="status">
          No tienes conexión de red. Algunas funciones podrían no estar disponibles.
        </div>
      )}

      <main className="shell-main">
        <ViewErrorBoundary key={location.pathname}>
          <Suspense fallback={<ViewSkeleton />}>
            <Outlet />
          </Suspense>
        </ViewErrorBoundary>
      </main>

      <NavegacionInferior />

      <AvisoActualizacion />

    </div>
  )
}
