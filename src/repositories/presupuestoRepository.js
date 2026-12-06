// Guarda y escucha el presupuesto mensual en Firestore.
import {
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

import { db } from '../config/firebase.js';

function referenciaPresupuesto(uid) {
  return doc(db, 'presupuestos', uid);
}

export function escucharPresupuesto(uid, alCambiar, alError) {
  return onSnapshot(
    referenciaPresupuesto(uid),
    { includeMetadataChanges: true },
    (snapshot) => {
      const datos = snapshot.exists() ? snapshot.data() : null;
      const monto = datos?.presupuestoMensual;

      alCambiar({
        monto:
          typeof monto === 'number' && Number.isFinite(monto) && monto > 0
            ? monto
            : null,
        invalido: Boolean(datos) && !(
          typeof monto === 'number' && Number.isFinite(monto) && monto > 0
        ),
        cargado: !snapshot.metadata.fromCache,
        desdeCache: snapshot.metadata.fromCache,
        sincronizacionPendiente: snapshot.metadata.hasPendingWrites,
      });
    },
    (error) => {
      console.error('No se pudo consultar el presupuesto:', error.code);
      alError(error);
    }
  );
}

export function guardarPresupuesto(uid, monto) {
  return setDoc(referenciaPresupuesto(uid), {
    presupuestoMensual: monto,
    actualizadoEn: serverTimestamp(),
  });
}

export function eliminarPresupuesto(uid) {
  return deleteDoc(referenciaPresupuesto(uid));
}
