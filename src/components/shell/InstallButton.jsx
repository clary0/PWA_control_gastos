// Botón PWA y guía de instalación específica para iOS.
import { useState } from 'react';
import { useInstalacion } from '../../hooks/useInstalacion.js';

export default function InstallButton() {
  const {
    puedeInstalar,
    yaInstalada,
    instalar,
  } = useInstalacion();

  const [ayuda, setAyuda] = useState(false);

  const esIOS =
    typeof navigator !== 'undefined' &&
    /iphone|ipad|ipod/i.test(navigator.userAgent);

  // Si ya está instalada, no mostrar el botón.
  if (yaInstalada) return null;

  // Si el navegador permite instalar.
  if (puedeInstalar) {
    return (
      <button
        type="button"
        className="btn btn-light btn-sm text-nowrap"
        onClick={instalar}
      >
        <i className="bi bi-download me-1" aria-hidden="true"></i>
        Instalar
      </button>
    );
  }

  // Instrucciones para instalar en iOS.
  if (!esIOS) return null;

  return (
    <>
      <button
        type="button"
        className="btn btn-light btn-sm text-nowrap"
        onClick={() => setAyuda(!ayuda)}
        aria-expanded={ayuda}
      >
        <i className="bi bi-download me-1" aria-hidden="true"></i>
        Instalar
      </button>

      {ayuda && (
        <div className="alert alert-light shadow small mb-0">
          Toca <i className="bi bi-box-arrow-up" aria-hidden="true"></i>
          <b> Compartir</b> y después
          <b> Agregar a pantalla de inicio</b>.
        </div>
      )}
    </>
  );
}
