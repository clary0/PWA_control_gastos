// Comprueba actualizaciones del Service Worker y permite instalarlas.
import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

// Registra el Service Worker y avisa cuando hay una versión nueva
export default function AvisoActualizacion() {
  const {
    needRefresh: [hayVersionNueva, setHayVersionNueva],
    updateServiceWorker,
  } = useRegisterSW()

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return

    let registration
    let comprobando = false
    let activo = true

    const comprobarActualizacion = async () => {
      if (!activo || comprobando || document.visibilityState !== 'visible') {
        return
      }

      comprobando = true

      try {
        if (!registration) {
          registration = await navigator.serviceWorker.ready
        }

        if (activo) {
          await registration.update()
        }
      } catch (error) {
        console.error('No se pudo comprobar si hay una actualización:', error)
      } finally {
        comprobando = false
      }
    }

    const intervalo = window.setInterval(
      () => void comprobarActualizacion(),
      60_000
    )
    document.addEventListener('visibilitychange', comprobarActualizacion)
    void comprobarActualizacion()

    return () => {
      activo = false
      window.clearInterval(intervalo)
      document.removeEventListener('visibilitychange', comprobarActualizacion)
    }
  }, [])

  if (!hayVersionNueva) return null

  return (
    <div
      className="toast show position-fixed"
      role="alert"
      style={{
        top: '80px',
        right: '16px',
        bottom: 'auto',
        left: 'auto',
        zIndex: 2000,
      }}
    >
      <div className="toast-body">
        Hay una versión nueva de la app.

        <div className="mt-2 d-flex gap-2">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => updateServiceWorker(true)}
          >
            Actualizar
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setHayVersionNueva(false)}
          >
            Después
          </button>
        </div>
      </div>
    </div>
  )
}
