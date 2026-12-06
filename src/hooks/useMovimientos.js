// Coordina movimientos de Firestore y calcula los totales financieros.
import { useCallback, useEffect, useState } from 'react';
import {
  escucharMovimientos,
  registrarMovimiento,
  eliminarMovimiento,
} from '../repositories/movimientosRepository';

import { useSesion } from '../sesion/useSesion';

export default function useMovimientos() {
  const { usuario } = useSesion();

  // Guardar los movimientos junto con el UID de su propietario.
  const [estadoMovimientos, setEstadoMovimientos] = useState({
    uid: null,
    datos: [],
    cargado: false,
    sincronizacionPendiente: false,
    desdeCache: true,
    error: false,
  });

  // Evitar mostrar movimientos de otro usuario.
  const movimientos =
    estadoMovimientos.uid === usuario?.uid
      ? estadoMovimientos.datos
      : [];
  const movimientosCargados =
    estadoMovimientos.uid === usuario?.uid && estadoMovimientos.cargado;
  const sincronizacionPendiente =
    estadoMovimientos.uid === usuario?.uid &&
    estadoMovimientos.sincronizacionPendiente;
  const movimientosDesdeCache =
    estadoMovimientos.uid !== usuario?.uid || estadoMovimientos.desdeCache;
  const errorSincronizacion =
    estadoMovimientos.uid === usuario?.uid && estadoMovimientos.error;
  const movimientosPendientes = movimientos.filter(
    (movimiento) => movimiento.pendiente
  ).length;

  // Escuchar los movimientos del usuario en Firestore.
  useEffect(() => {
    if (!usuario?.uid) return;

    const uid = usuario.uid;

    const dejarDeEscuchar = escucharMovimientos(
      uid,
      (datos, sincronizacion) => {
        setEstadoMovimientos({
          uid,
          datos,
          cargado: true,
          sincronizacionPendiente: sincronizacion.hayCambiosPendientes,
          desdeCache: sincronizacion.desdeCache,
          error: false,
        });
      },
      () => {
        setEstadoMovimientos((actual) => ({
          uid,
          datos: actual.uid === uid ? actual.datos : [],
          cargado: true,
          sincronizacionPendiente: false,
          desdeCache: true,
          error: true,
        }));
      }
    );

    return dejarDeEscuchar;
  }, [usuario?.uid]);

  // Registrar un movimiento y devolver su ID.
  const agregar = useCallback(
    (movimiento) => {
      if (!usuario) return;

      return registrarMovimiento(usuario, movimiento);
    },
    [usuario]
  );

  // Eliminar un movimiento.
  const eliminar = useCallback((id) => {
    eliminarMovimiento(id);
  }, []);

  // Calcular ingresos.
  const ingresos = movimientos
    .filter((movimiento) => movimiento.tipo === 'ingreso')
    .reduce((total, movimiento) => total + movimiento.cantidad, 0);

  // Calcular gastos.
  const gastos = movimientos
    .filter((movimiento) => movimiento.tipo === 'gasto')
    .reduce((total, movimiento) => total + movimiento.cantidad, 0);

  // Calcular dinero disponible.
  const disponible = ingresos - gastos;

  return {
    movimientos,
    movimientosCargados,
    movimientosPendientes,
    sincronizacionPendiente,
    movimientosDesdeCache,
    errorSincronizacion,
    ingresos,
    gastos,
    disponible,
    agregar,
    eliminar,
  };
}
