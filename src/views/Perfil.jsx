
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
        <p className="text-secondary mb-4">
          Administra tu información y tu sesión.
        </p>

        {!usuario ? (
          <div className="area-contenido text-center p-4">
            <i className="bi bi-person-circle fs-1 text-secondary"></i>
            <p className="mt-3 mb-0">
              Cargando información de tu cuenta...
            </p>
          </div>
        ) : (
          <div className="area-contenido p-4 text-center">

            {usuario.isAnonymous ? (
              <>
                <div
                  className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: 100, height: 100 }}
                >
                  <i className="bi bi-person fs-1 text-success"></i>
                </div>

                <span className="badge rounded-pill text-bg-secondary mb-3">
                  Cuenta de invitado
                </span>

                <h3 className="fw-semibold mb-2">
                  ¡Hola!
                </h3>

                <p className="text-secondary mb-4">
                  Estás utilizando Gastos como invitado.
                  Vincula tu cuenta con Google para identificarte.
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

                {!enLinea && (
                  <p className="text-secondary small mt-3 mb-0">
                    <i className="bi bi-wifi-off me-1"></i>
                    Necesitas conexión a Internet para iniciar sesión.
                  </p>
                )}
              </>
            ) : (
              <>
                {usuario.photoURL ? (
                  <img
                    src={usuario.photoURL}
                    alt="Foto de perfil"
                    className="rounded-circle mb-3 border border-3"
                    width="100"
                    height="100"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: 100, height: 100 }}
                  >
                    <i className="bi bi-person fs-1 text-success"></i>
                  </div>
                )}

                <span className="badge rounded-pill text-bg-success mb-3">
                  <i className="bi bi-patch-check-fill me-1"></i>
                  Cuenta vinculada
                </span>

                <h3 className="fw-semibold mb-1">
                  {usuario.displayName || 'Mi cuenta'}
                </h3>

                <p className="text-secondary mb-4">
                  <i className="bi bi-envelope me-2"></i>
                  {usuario.email}
                </p>

                <hr />

                <div className="text-start mb-3">
                  <p className="small text-secondary mb-1">
                    TIPO DE CUENTA
                  </p>
                  <p className="mb-0 fw-medium">
                    <i className="bi bi-google text-success me-2"></i>
                    Google
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-outline-danger w-100 py-2 mt-2"
                  onClick={salir}
                  disabled={!enLinea}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Cerrar sesión
                </button>

                {!enLinea && (
                  <p className="text-secondary small mt-3 mb-0">
                    <i className="bi bi-wifi-off me-1"></i>
                    Necesitas conexión para cerrar sesión.
                  </p>
                )}
              </>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
