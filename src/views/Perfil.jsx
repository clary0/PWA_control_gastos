import { useSesion } from '../sesion/useSesion.js';
import { useEnLinea } from '../hooks/useEnLinea.js';

export default function Perfil() {
  const { usuario, entrarConGoogle, salir } = useSesion();
  const enLinea = useEnLinea();

  return (
    <>
      <section className="vista-actual">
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
                    <i className="bi bi-person-fill fs-1 text-success"></i>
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
                    <i className="bi bi-person-fill fs-1 text-success"></i>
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
                    CORREO ELECTRÓNICO
                  </p>
                  <p className="mb-0 fw-medium text-break">
                    <i className="bi bi-envelope me-2 text-success"></i>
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
                    <i className="bi bi-google me-2"></i>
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
                      <i className="bi bi-google text-success me-2"></i>
                      Google
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-danger w-100 py-2"
                    onClick={salir}
                    disabled={!enLinea}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Cerrar sesión
                  </button>
                </>
              )}

              {!enLinea && (
                <p className="text-secondary small mt-3 mb-0">
                  <i className="bi bi-wifi-off me-1"></i>
                  Algunas acciones requieren conexión a Internet.
                </p>
              )}

            </div>
          </div>
        )}

      </section>
    </>
  );
}