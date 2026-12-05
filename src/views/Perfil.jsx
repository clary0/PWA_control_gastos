import { useSesion } from '../sesion/useSesion.js';
import { useEnLinea } from '../hooks/useEnLinea.js';

export default function Perfil() {
  const { usuario, entrarConGoogle, salir } = useSesion();
  const enLinea = useEnLinea();

  return (
    <main className="shell-main">
      <section className="vista-actual">
        <p className="etiqueta">MI CUENTA</p>
        <h2>Mi perfil</h2>

        {!usuario ? (
          <div className="area-contenido text-center p-4">
            <i className="bi bi-person-circle fs-1 text-secondary"></i>
            <p className="mt-3 mb-0">
              Cargando información de tu cuenta...
            </p>
          </div>
        ) : (
          <div className="area-contenido p-0 overflow-hidden">


            <div style={{
                  background: '#1e4938',
                  height: '145px'
                  }}
            ></div>

            <div className="px-4 pb-4 text-center">

              <div style={{ marginTop: '-45px' }}>
                {usuario.isAnonymous ? (
                  <div
                    className="rounded-circle bg-white d-flex align-items-center justify-content-center mx-auto border border-3"
                    style={{ width: 90, height: 90 }}
                  >
                    <i className="bi bi-person-fill fs-1 text-success"></i>
                  </div>
                ) : usuario.photoURL ? (
                  <img
                    src={usuario.photoURL}
                    alt="Foto de perfil"
                    className="rounded-circle border border-3 border-white"
                    width="90"
                    height="90"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-white d-flex align-items-center justify-content-center mx-auto border border-3"
                    style={{ width: 90, height: 90 }}
                  >
                    <i className="bi bi-person-fill fs-1 text-success"></i>
                  </div>
                )}
              </div>

              <h4 className="fw-semibold mt-3 mb-1">
                {usuario.isAnonymous
                  ? 'Usuario invitado'
                  : usuario.displayName || 'Mi cuenta'}
              </h4>

              <span className="badge rounded-pill text-bg-success mb-3">
                {usuario.isAnonymous
                  ? 'Cuenta de invitado'
                  : 'Cuenta vinculada'}
              </span>

              {!usuario.isAnonymous && (
                <div className="bg-light rounded-3 p-3 text-start mb-3">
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
                  <div className="d-flex align-items-center justify-content-between py-3 border-top border-bottom mb-3">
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
    </main>
  );
}
