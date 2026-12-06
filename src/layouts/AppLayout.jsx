// Distribución general: encabezado, navegación, contenido y estado de conexión.
import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'

import AppHeader from '../components/shell/AppHeader.jsx'
import ViewErrorBoundary from '../components/shell/ViewErrorBoundary.jsx'
import useOnlineStatus from '../hooks/useOnlineStatus.js'
import AvisoActualizacion from '../components/AvisoActualizacion.jsx'
import NavegacionInferior from '../components/shell/NavegacionInferior.jsx'
import ViewSkeleton from '../components/shell/ViewSkeleton.jsx'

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
