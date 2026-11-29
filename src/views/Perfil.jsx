import { useSesion } from '../sesion/useSesion.js';
import { useEnLinea } from '../hooks/useEnLinea.js';

export default function Perfil() {
  const { usuario, entrarConGoogle, salir } = useSesion();
  const enLinea = useEnLinea();

  return (
    <main className="shell-main">
      <section className="vista-actual perfil-vista">

        <p className="etiqueta">MI CUENTA</p>
        <h2>Mi perfil</h2>

        {!usuario ? (
          <div className="perfil-cargando">
            <i className="bi bi-person-circle perfil-icono-cargando"></i>

            <p>
              Cargando información de tu cuenta...
            </p>
          </div>
        ) : (
          <div className="perfil-contenedor">

            {/* Encabezado verde */}
            <div className="perfil-portada"></div>

            <div className="perfil-contenido">

              {/* Fotografía o icono de perfil */}
              <div className="perfil-avatar-contenedor">

                {usuario.isAnonymous ? (
                  <div className="perfil-avatar perfil-avatar-icono">
                    <i className="bi bi-person-fill"></i>
                  </div>
                ) : usuario.photoURL ? (
                  <img
                    src={usuario.photoURL}
                    alt="Foto de perfil"
                    className="perfil-avatar perfil-avatar-imagen"
                  />
                ) : (
                  <div className="perfil-avatar perfil-avatar-icono">
                    <i className="bi bi-person-fill"></i>
                  </div>
                )}

              </div>

              {/* Nombre y tipo de cuenta */}
              <h3 className="perfil-nombre">
                {usuario.isAnonymous
                  ? 'Usuario invitado'
                  : usuario.displayName || 'Mi cuenta'}
              </h3>

              <span className="perfil-estado">
                {usuario.isAnonymous
                  ? 'Cuenta de invitado'
                  : 'Cuenta vinculada'}
              </span>

              {/* Correo electrónico */}
              {!usuario.isAnonymous && (
                <div className="perfil-correo">

                  <p className="perfil-etiqueta-dato">
                    CORREO ELECTRÓNICO
                  </p>

                  <p className="perfil-dato">
                    <i className="bi bi-envelope"></i>
                    {usuario.email || 'Sin correo registrado'}
                  </p>

                </div>
              )}

              {/* Opciones de cuenta */}
              {usuario.isAnonymous ? (
                <>

                  <p className="perfil-descripcion">
                    Vincula tu cuenta con Google para identificarte
                    al utilizar la aplicación.
                  </p>

                  <button
                    type="button"
                    className="perfil-boton-google"
                    onClick={entrarConGoogle}
                    disabled={!enLinea}
                  >
                    <i className="bi bi-google"></i>
                    Continuar con Google
                  </button>

                </>
              ) : (
                <>

                  <div className="perfil-metodo">

                    <span>Método de acceso</span>

                    <strong>
                      <i className="bi bi-google"></i>
                      Google
                    </strong>

                  </div>

                  <button
                    type="button"
                    className="perfil-boton-salir"
                    onClick={salir}
                    disabled={!enLinea}
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    Cerrar sesión
                  </button>

                </>
              )}

              {/* Aviso cuando no hay conexión */}
              {!enLinea && (
                <p className="perfil-aviso-offline">
                  <i className="bi bi-wifi-off"></i>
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