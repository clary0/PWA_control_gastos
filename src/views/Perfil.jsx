// Presenta la cuenta, sincronización y presupuesto mensual.
import { useEffect, useState } from 'react';
import { useSesion } from '../sesion/useSesion.js';
import { useEnLinea } from '../hooks/useEnLinea.js';
import useMovimientos from '../hooks/useMovimientos.js';
import {
  eliminarPresupuesto,
  escucharPresupuesto,
  guardarPresupuesto as guardarPresupuestoFirestore,
} from '../repositories/presupuestoRepository.js';

function leerPresupuestoAnterior(uid) {
  try {
    const valor = window.localStorage.getItem(
      `control-gastos:presupuesto-mensual:${uid}`
    ) || '';
    const cantidad = Number(valor);

    return Number.isFinite(cantidad) && cantidad > 0
      ? String(cantidad)
      : '';
  } catch (error) {
    console.error('No se pudo recuperar el presupuesto anterior:', error);
    return '';
  }
}

function limpiarPresupuestoAnterior(uid) {
  try {
    window.localStorage.removeItem(
      `control-gastos:presupuesto-mensual:${uid}`
    );
    return true;
  } catch (error) {
    console.error('No se pudo limpiar el presupuesto anterior:', error);
    return false;
  }
}

function formatoDinero(cantidad) {
  return cantidad.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN',
  });
}

function PresupuestoMensual({ uid, movimientos, enLinea }) {
  const [estadoPresupuesto, setEstadoPresupuesto] = useState(null);
  const [entrada, setEntrada] = useState(() => {
    const valorAnterior = leerPresupuestoAnterior(uid);
    return {
      uid,
      valor: valorAnterior,
      editada: false,
      migracion: Boolean(valorAnterior),
    };
  });
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    const dejarDeEscuchar = escucharPresupuesto(
      uid,
      (datos) => {
        setEstadoPresupuesto({ uid, ...datos, error: false });
        setEntrada((actual) => {
          if (actual.uid === uid && actual.editada) return actual;

          if (datos.monto !== null) {
            return {
              uid,
              valor: String(datos.monto),
              editada: false,
              migracion: false,
            };
          }

          if (actual.uid === uid) return actual;

          return {
            uid,
            valor: '',
            editada: false,
            migracion: false,
          };
        });
      },
      () => {
        setEstadoPresupuesto({
          uid,
          monto: null,
          invalido: false,
          cargado: false,
          desdeCache: true,
          sincronizacionPendiente: false,
          error: true,
        });
        setMensaje({
          tipo: 'danger',
          texto: 'No se pudo consultar el presupuesto de tu cuenta.',
        });
      }
    );

    return dejarDeEscuchar;
  }, [uid]);

  const estado =
    estadoPresupuesto?.uid === uid
      ? estadoPresupuesto
      : {
          monto: null,
          invalido: false,
          cargado: false,
          desdeCache: true,
          sincronizacionPendiente: false,
          error: false,
        };
  const valorPresupuesto =
    entrada.uid === uid
      ? entrada.valor
      : estado.monto === null
        ? ''
        : String(estado.monto);
  const fechaActual = new Date();
  const mesActual = `${fechaActual.getFullYear()}-${String(
    fechaActual.getMonth() + 1
  ).padStart(2, '0')}`;
  const gastosDelMes = movimientos.reduce((total, movimiento) => {
    if (
      movimiento.tipo !== 'gasto' ||
      typeof movimiento.fecha !== 'string' ||
      !movimiento.fecha.startsWith(mesActual)
    ) {
      return total;
    }

    return total + (Number(movimiento.cantidad) || 0);
  }, 0);
  const montoPresupuesto = estado.monto || 0;
  const porcentajePresupuesto =
    montoPresupuesto > 0
      ? Math.min((gastosDelMes / montoPresupuesto) * 100, 100)
      : 0;
  const excedioPresupuesto =
    montoPresupuesto > 0 && gastosDelMes > montoPresupuesto;

  const guardarPresupuesto = (evento) => {
    evento.preventDefault();

    const cantidad = Number(valorPresupuesto);
    if (!Number.isFinite(cantidad) || cantidad <= 0) {
      setMensaje({
        tipo: 'danger',
        texto: 'Ingresa un presupuesto mensual mayor que cero.',
      });
      return;
    }

    const valor = String(cantidad);
    setEntrada({ uid, valor, editada: false, migracion: false });
    setMensaje({
      tipo: 'info',
      texto: enLinea
        ? 'Guardando presupuesto en tu cuenta...'
        : 'Se guardará en tu cuenta cuando vuelva la conexión.',
    });

    guardarPresupuestoFirestore(uid, cantidad)
      .then(() => {
        setMensaje({
          tipo: 'success',
          texto: limpiarPresupuestoAnterior(uid)
            ? 'Presupuesto guardado en tu cuenta.'
            : 'Presupuesto guardado; no se pudo limpiar la copia anterior.',
        });
      })
      .catch((error) => {
        console.error('No se pudo guardar el presupuesto mensual:', error);
        setMensaje({
          tipo: 'danger',
          texto: 'No se pudo guardar. Revisa la conexión y los permisos.',
        });
      });
  };

  const quitarPresupuesto = () => {
    const copiaAnteriorLimpiada = limpiarPresupuestoAnterior(uid);
    setEntrada({ uid, valor: '', editada: false, migracion: false });
    setMensaje({
      tipo: 'info',
      texto: enLinea
        ? 'Quitando presupuesto de tu cuenta...'
        : 'Se quitará de tu cuenta cuando vuelva la conexión.',
    });

    eliminarPresupuesto(uid)
      .then(() => {
        setMensaje({
          tipo: copiaAnteriorLimpiada ? 'success' : 'warning',
          texto: copiaAnteriorLimpiada
            ? 'Presupuesto mensual eliminado de tu cuenta.'
            : 'Presupuesto eliminado; no se pudo limpiar la copia anterior.',
        });
      })
      .catch((error) => {
        console.error('No se pudo eliminar el presupuesto mensual:', error);
        setMensaje({
          tipo: 'danger',
          texto: 'No se pudo eliminar. Revisa la conexión y los permisos.',
        });
      });
  };

  const notaPresupuesto = estado.error
    ? 'No se pudo consultar Firestore. Revisa la conexión e inténtalo de nuevo.'
    : estado.invalido
      ? 'El presupuesto guardado no tiene un valor válido.'
      : entrada.migracion && estado.monto === null
        ? 'Encontramos tu presupuesto anterior en este dispositivo. Pulsa Guardar para pasarlo a Firestore.'
      : estado.sincronizacionPendiente
        ? 'Cambios pendientes: se sincronizarán cuando haya conexión.'
        : !enLinea
          ? 'Sin conexión. Se muestra la última copia disponible.'
          : !estado.cargado || estado.desdeCache
            ? 'Consultando tu presupuesto en Firestore...'
            : 'Guardado en tu cuenta y disponible en tus dispositivos.';

  return (
    <section
      className="perfil-panel"
      aria-labelledby="perfil-presupuesto-titulo"
    >
      <div className="perfil-panel-encabezado">
        <span
          className="perfil-panel-icono perfil-panel-icono--presupuesto"
          aria-hidden="true"
        >
          <i className="bi bi-wallet2"></i>
        </span>
        <div>
          <h3 id="perfil-presupuesto-titulo">Presupuesto mensual</h3>
          <span className="perfil-panel-subtitulo">
            Controla tus gastos de este mes
          </span>
        </div>
      </div>

      <form
        className="perfil-presupuesto-formulario"
        onSubmit={guardarPresupuesto}
      >
        <label htmlFor="perfil-presupuesto">Límite mensual (MXN)</label>
        <div className="perfil-presupuesto-campos">
          <input
            id="perfil-presupuesto"
            className="form-control"
            type="number"
            min="1"
            step="1"
            inputMode="decimal"
            value={valorPresupuesto}
            onChange={(evento) => {
              setEntrada({
                uid,
                valor: evento.target.value,
                editada: true,
                migracion: false,
              });
              setMensaje(null);
            }}
            required
          />
          <button className="btn btn-gastos" type="submit">
            Guardar
          </button>
        </div>
      </form>

      {montoPresupuesto > 0 ? (
        <div className="perfil-presupuesto-resumen">
          <div className="perfil-presupuesto-importes">
            <span>Gastado este mes</span>
            <strong>{formatoDinero(gastosDelMes)}</strong>
          </div>
          <div
            className="progress perfil-presupuesto-progreso"
            role="progressbar"
            aria-label="Porcentaje del presupuesto mensual utilizado"
            aria-valuenow={Math.round(porcentajePresupuesto)}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className={`progress-bar ${
                excedioPresupuesto ? 'bg-danger' : 'bg-success'
              }`}
              style={{ width: `${porcentajePresupuesto}%` }}
            ></div>
          </div>
          <p className="perfil-presupuesto-restante">
            {excedioPresupuesto
              ? `Excediste el límite por ${formatoDinero(
                  gastosDelMes - montoPresupuesto
                )}.`
              : `Disponible: ${formatoDinero(
                  montoPresupuesto - gastosDelMes
                )}.`}
          </p>
          <button
            className="btn btn-link perfil-presupuesto-quitar"
            type="button"
            onClick={quitarPresupuesto}
          >
            Quitar presupuesto
          </button>
        </div>
      ) : (
        <p className="perfil-presupuesto-ayuda">
          Aún no defines un límite para tus gastos mensuales.
        </p>
      )}

      <p className="perfil-presupuesto-nota">
        {notaPresupuesto}
      </p>

      {mensaje && (
        <div
          className={`alert alert-${mensaje.tipo} perfil-presupuesto-mensaje`}
          role={mensaje.tipo === 'danger' ? 'alert' : 'status'}
        >
          {mensaje.texto}
        </div>
      )}
    </section>
  );
}

export default function Perfil() {
  const { usuario, entrarConGoogle, salir } = useSesion();
  const enLinea = useEnLinea();
  const {
    movimientos,
    movimientosCargados,
    movimientosPendientes,
    sincronizacionPendiente,
    movimientosDesdeCache,
    errorSincronizacion,
  } = useMovimientos();
  const comprobandoSincronizacion =
    enLinea &&
    !errorSincronizacion &&
    (!movimientosCargados || movimientosDesdeCache);
  const tituloSincronizacion = !enLinea
    ? 'Sin conexión'
    : errorSincronizacion
      ? 'Sin actualizar'
    : comprobandoSincronizacion
      ? 'Comprobando'
      : sincronizacionPendiente
        ? 'Cambios pendientes'
        : 'Al día';
  const detalleSincronizacion = !enLinea
    ? movimientosPendientes > 0
      ? `${movimientosPendientes} ${
          movimientosPendientes === 1 ? 'movimiento pendiente' : 'movimientos pendientes'
        } por sincronizar.`
      : 'Los movimientos nuevos se sincronizarán cuando vuelva la conexión.'
    : errorSincronizacion
      ? 'No se pudieron consultar tus movimientos. Revisa la conexión e inténtalo de nuevo.'
    : comprobandoSincronizacion
      ? 'Consultando el estado de tus movimientos en la nube.'
      : sincronizacionPendiente
        ? movimientosPendientes > 0
          ? `${movimientosPendientes} ${
              movimientosPendientes === 1
                ? 'movimiento pendiente'
                : 'movimientos pendientes'
            } por confirmar.`
          : 'Hay cambios recientes esperando confirmación.'
        : 'Tus movimientos están sincronizados.';
  const iconoSincronizacion = !enLinea
    ? 'bi-wifi-off'
    : errorSincronizacion
      ? 'bi-cloud-slash'
    : comprobandoSincronizacion
      ? 'bi-arrow-repeat'
      : sincronizacionPendiente
        ? 'bi-cloud-arrow-up'
        : 'bi-cloud-check';
  const claseSincronizacion = !enLinea
    ? 'sin-conexion'
    : errorSincronizacion
      ? 'error'
    : comprobandoSincronizacion
      ? 'comprobando'
      : sincronizacionPendiente
        ? 'pendiente'
        : 'correcta';

  return (
    <>
      <section className="vista-actual vista-actual--perfil">
        <h1>Mi perfil</h1>

        {!usuario ? (
          <div className="perfil-cargando">
            <i className="bi bi-person-circle perfil-icono-cargando"></i>

            <p>
              Cargando información de tu cuenta...
            </p>
          </div>
        ) : (
          <div className="area-contenido perfil-card">
            <div className="perfil-portada" aria-hidden="true"></div>

            <div className="perfil-cuerpo">
              <div className="perfil-avatar-contenedor">
                {usuario.isAnonymous ? (
                  <div className="perfil-avatar">
                    <i
                      className="bi bi-person-fill fs-1 text-success"
                      aria-hidden="true"
                    ></i>
                  </div>
                ) : usuario.photoURL ? (
                  <img
                    src={usuario.photoURL}
                    alt="Foto de perfil"
                    className="perfil-avatar perfil-avatar-foto"
                    width="90"
                    height="90"
                  />
                ) : (
                  <div className="perfil-avatar">
                    <i
                      className="bi bi-person-fill fs-1 text-success"
                      aria-hidden="true"
                    ></i>
                  </div>
                )}
              </div>

              <h2 className="perfil-nombre">
                {usuario.isAnonymous
                  ? 'Usuario invitado'
                  : usuario.displayName || 'Mi cuenta'}
              </h2>

              <span className="perfil-insignia badge rounded-pill text-bg-success">
                {usuario.isAnonymous
                  ? 'Cuenta de invitado'
                  : 'Cuenta vinculada'}
              </span>

              {!usuario.isAnonymous && (
                <div className="perfil-correo text-start">
                  <p className="small text-secondary mb-1">
                    Correo electrónico
                  </p>
                  <p className="mb-0 fw-medium text-break">
                    <i
                      className="bi bi-envelope me-2 text-success"
                      aria-hidden="true"
                    ></i>
                    {usuario.email || 'Sin correo registrado'}
                  </p>

                </div>
              )}

              {usuario.isAnonymous ? (
                <>
                  <p className="text-secondary small mb-4">
                    Vincula tu cuenta con Google para identificarte
                    al utilizar la aplicación.
                  </p>

                  <button
                    type="button"
                    className="btn btn-success w-100 py-2"
                    onClick={entrarConGoogle}
                    disabled={!enLinea}
                  >
                    <i className="bi bi-google me-2" aria-hidden="true"></i>
                    Continuar con Google
                  </button>
                </>
              ) : (
                <>
                  <div className="perfil-metodo-acceso d-flex align-items-center justify-content-between">
                    <span className="text-secondary small">
                      Método de acceso
                    </span>
                    <span className="fw-medium small">
                      <i
                        className="bi bi-google text-success me-2"
                        aria-hidden="true"
                      ></i>
                      Google
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-danger w-100 py-2"
                    onClick={salir}
                    disabled={!enLinea}
                  >
                    <i
                      className="bi bi-box-arrow-right me-2"
                      aria-hidden="true"
                    ></i>
                    Cerrar sesión
                  </button>
                </>
              )}

              {!enLinea && (
                <p className="text-secondary small mt-3 mb-0">
                  <i className="bi bi-wifi-off me-1" aria-hidden="true"></i>
                  Algunas acciones requieren conexión a Internet.
                </p>
              )}

              <div className="perfil-paneles">
                <section
                  className="perfil-panel"
                  aria-labelledby="perfil-sincronizacion-titulo"
                  role="status"
                >
                  <div className="perfil-panel-encabezado">
                    <span
                      className={`perfil-panel-icono perfil-panel-icono--${claseSincronizacion}`}
                      aria-hidden="true"
                    >
                      <i className={`bi ${iconoSincronizacion}`}></i>
                    </span>
                    <div>
                      <h3 id="perfil-sincronizacion-titulo">Sincronización</h3>
                      <span className={`perfil-sync-etiqueta perfil-sync-etiqueta--${claseSincronizacion}`}>
                        {tituloSincronizacion}
                      </span>
                    </div>
                  </div>
                  <p className="perfil-panel-descripcion">
                    {detalleSincronizacion}
                  </p>
                </section>

                <PresupuestoMensual
                  key={usuario.uid}
                  uid={usuario.uid}
                  movimientos={movimientos}
                  enLinea={enLinea}
                />
              </div>

            </div>
          </div>
        )}

      </section>
    </>
  );
}