// Detecta la instalación disponible y controla el proceso de instalación PWA.
import { useSyncExternalStore } from 'react';

// Evento que permite instalar la PWA.
let aviso = null;

// Estado de instalación.
let instalada =
  typeof window !== 'undefined' &&
  (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );

const oyentes = new Set();

const notificar = () => {
  oyentes.forEach((fn) => fn());
};

// Detectar cambios en el estado de instalación.
function comprobarInstalacion() {
  if (typeof window === 'undefined') return;

  const nuevaInstalacion =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (nuevaInstalacion !== instalada) {
    instalada = nuevaInstalacion;

    if (instalada) {
      aviso = null;
    }

    notificar();
  }
}

if (typeof window !== 'undefined') {
  const modoStandalone = window.matchMedia(
    '(display-mode: standalone)'
  );

  // Detectar cuando el navegador permite instalar.
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();

    if (instalada) return;

    aviso = e;
    notificar();
  });

  // Detectar cuando se instala la aplicación.
  window.addEventListener('appinstalled', () => {
    instalada = true;
    aviso = null;
    notificar();
  });

  // Detectar cambios en el modo de visualización.
  modoStandalone.addEventListener('change', comprobarInstalacion);
}

// Suscripción a los cambios.
function suscribir(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

// Obtener el estado actual.
function obtenerEstado() {
  return `${instalada}-${aviso !== null}`;
}

// Hook personalizado.
export function useInstalacion() {
  const estado = useSyncExternalStore(
    suscribir,
    obtenerEstado,
    () => 'false-false'
  );

  // Instalar la aplicación.
  async function instalar() {
    if (!aviso || instalada) return;

    const evento = aviso;
    aviso = null;
    notificar();

    await evento.prompt();

    const { outcome } = await evento.userChoice;

    console.log('Instalación de Control de Gastos:', outcome);

    comprobarInstalacion();
  }

  return {
    puedeInstalar: estado.split('-')[1] === 'true',
    yaInstalada: instalada,
    instalar,
  };
}
