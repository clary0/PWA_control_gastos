
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import useMovimientos from '../hooks/useMovimientos';
import { useListaProductos } from '../hooks/useProductos';
import { guardarFotografia } from '../repositories/fotografiasRepository.js';
import { imagenesActivas } from '../config/cloudinary.js';
import { guardarImagenPendiente } from '../modules/imagenes/imagenesRepository.js';

export default function Registrar() {
  const navigate = useNavigate();
  const { agregar } = useMovimientos();

  const { datos, cargando, error, reintentar } = useListaProductos();

  const productos = datos?.productos ?? [];

  // Obtener la fecha actual.
  const obtenerFechaActual = () => {
    const fechaActual = new Date();
    const anio = fechaActual.getFullYear();
    const mes = String(fechaActual.getMonth() + 1).padStart(2, '0');
    const dia = String(fechaActual.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  };

  // Estados del formulario.
  const [tipo, setTipo] = useState('ingreso');
  const [concepto, setConcepto] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [fecha, setFecha] = useState(obtenerFechaActual());
  const [mensaje, setMensaje] = useState('');

  // Estados de productos y fotografías.
  const [productoSeleccionado, setProductoSeleccionado] = useState('');
  const [productoDetalle, setProductoDetalle] = useState(null);
  const [fotografia, setFotografia] = useState(null);

  // Crear vista previa de la fotografía.
  const vistaPrevia = useMemo(
    () => (fotografia ? URL.createObjectURL(fotografia) : ''),
    [fotografia]
  );

  // Liberar la URL de la fotografía cuando ya no se utiliza.
  useEffect(() => {
    return () => {
      if (vistaPrevia) {
        URL.revokeObjectURL(vistaPrevia);
      }
    };
  }, [vistaPrevia]);

  // Seleccionar un producto de la API.
  const manejarProducto = (e) => {
    const id = e.target.value;

    setProductoSeleccionado(id);

    const producto = productos.find(
      (p) => String(p.id) === id
    );

    if (producto) {
      setProductoDetalle(producto);
      setConcepto(producto.titulo);
      setCantidad(String(producto.precio));
    } else {
      setProductoDetalle(null);
      setConcepto('');
      setCantidad('');
    }
  };

  // Cambiar entre ingreso y gasto.
  const manejarTipo = (nuevoTipo) => {
    setTipo(nuevoTipo);
    setProductoSeleccionado('');
    setProductoDetalle(null);
    setConcepto('');
    setCantidad('');
    setFotografia(null);
    setMensaje('');
  };

  // Guardar movimiento y fotografía.
  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (
      !concepto.trim() ||
      !cantidad ||
      Number(cantidad) <= 0 ||
      !Number.isFinite(Number(cantidad)) ||
      !fecha
    ) {
      setMensaje('Completa todos los campos con información válida.');
      return;
    }

    try {
      const id = await agregar({
        tipo,
        concepto: concepto.trim(),
        cantidad: Number(cantidad),
        fecha,
        conImagen: tipo === 'gasto' && Boolean(fotografia),
      });

      if (!id) {
        setMensaje(
          'No se pudo registrar el movimiento. Revisa tu sesión.'
        );
        return;
      }

      // Guardar fotografía del gasto.
      if (tipo === 'gasto' && fotografia) {
        await guardarFotografia(id, fotografia);

        if (imagenesActivas) {
          await guardarImagenPendiente(id, fotografia);
        }
      }

      setMensaje('');
      navigate('/movimientos');
    } catch (error) {
      console.error('Error al guardar el movimiento:', error);

      setMensaje(
        'No se pudo guardar el movimiento o su fotografía. Inténtalo nuevamente.'
      );
    }
  };

  return (
    <main className="shell-main">
      <section className="vista-actual registrar-vista">

        <p className="etiqueta">MIS FINANZAS</p>

        <h2>Nuevo movimiento</h2>

        <p className="registrar-descripcion">
          Registra tus ingresos y gastos fácilmente.
        </p>

        <div className="registrar-contenido">

          <form
            onSubmit={manejarEnvio}
            className="registrar-formulario"
          >

            {/* Tipo de movimiento */}
            <div className="registrar-grupo">

              <label className="registrar-label">
                Tipo de movimiento
              </label>

              <div className="registrar-tipos">

                <button
                  type="button"
                  className={`registrar-tipo ${
                    tipo === 'ingreso' ? 'seleccionado' : ''
                  }`}
                  onClick={() => manejarTipo('ingreso')}
                >
                  <i className="bi bi-arrow-down-circle"></i>
                  <span>Ingreso</span>
                </button>

                <button
                  type="button"
                  className={`registrar-tipo ${
                    tipo === 'gasto' ? 'seleccionado' : ''
                  }`}
                  onClick={() => manejarTipo('gasto')}
                >
                  <i className="bi bi-arrow-up-circle"></i>
                  <span>Gasto</span>
                </button>

              </div>
            </div>

            {/* Opciones para gastos */}
            {tipo === 'gasto' && (
              <>

                {/* Seleccionar producto */}
                <div className="registrar-grupo">

                  <label
                    htmlFor="producto"
                    className="registrar-label"
                  >
                    <i className="bi bi-bag"></i>
                    Seleccionar producto
                  </label>

                  {cargando && (
                    <p className="registrar-ayuda">
                      Cargando productos...
                    </p>
                  )}

                  {error && (
                    <div
                      className="registrar-alerta"
                      role="alert"
                    >
                      <span>
                        No se pudieron cargar los productos.
                      </span>

                      <button
                        type="button"
                        className="registrar-reintentar"
                        onClick={reintentar}
                      >
                        Intentar nuevamente
                      </button>
                    </div>
                  )}

                  {!cargando && !error && (
                    <select
                      id="producto"
                      className="registrar-control"
                      value={productoSeleccionado}
                      onChange={manejarProducto}
                      disabled={!productos.length}
                    >
                      <option value="">
                        Selecciona un producto...
                      </option>

                      {productos.map((producto) => (
                        <option
                          key={producto.id}
                          value={producto.id}
                        >
                          {producto.titulo} - ${producto.precio}
                        </option>
                      ))}
                    </select>
                  )}

                  <small className="registrar-ayuda">
                    Productos obtenidos desde DummyJSON.
                  </small>

                </div>

                {/* Detalles del producto seleccionado */}
                {productoDetalle && (
                  <div className="registrar-producto">

                    <p className="registrar-producto-titulo">
                      PRODUCTO SELECCIONADO
                    </p>

                    {productoDetalle.imagen ? (
                      <img
                        src={productoDetalle.imagen}
                        alt={productoDetalle.titulo}
                        className="registrar-producto-imagen"
                        onError={(e) => {
                          e.currentTarget.classList.add(
                            'imagen-error-oculta'
                          );
                        }}
                      />
                    ) : (
                      <p className="registrar-ayuda">
                        Este producto no tiene una imagen disponible.
                      </p>
                    )}

                    <p className="registrar-producto-nombre">
                      {productoDetalle.titulo}
                    </p>

                    <p className="registrar-producto-precio">
                      ${productoDetalle.precio}
                    </p>

                  </div>
                )}

                {/* Fotografía del gasto */}
                <div className="registrar-grupo">

                  <label
                    htmlFor="fotografia"
                    className="registrar-label"
                  >
                    <i className="bi bi-camera"></i>
                    Fotografía del gasto
                  </label>

                  <input
                    id="fotografia"
                    type="file"
                    className="registrar-control"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => {
                      setFotografia(e.target.files?.[0] ?? null);
                    }}
                  />

                  <small className="registrar-ayuda">
                    Toma una fotografía o selecciona una imagen.
                  </small>

                </div>

                {/* Vista previa de la fotografía */}
                {vistaPrevia && (
                  <div className="registrar-vista-previa">

                    <p className="registrar-label">
                      <i className="bi bi-image"></i>
                      Vista previa
                    </p>

                    <img
                      src={vistaPrevia}
                      alt="Fotografía del gasto"
                      className="registrar-fotografia"
                    />

                    <button
                      type="button"
                      className="registrar-quitar-foto"
                      onClick={() => setFotografia(null)}
                    >
                      <i className="bi bi-trash"></i>
                      Quitar fotografía
                    </button>

                  </div>
                )}

              </>
            )}

            {/* Concepto */}
            <div className="registrar-grupo">

              <label
                htmlFor="concepto"
                className="registrar-label"
              >
                <i className="bi bi-pencil"></i>
                Concepto
              </label>

              <input
                id="concepto"
                type="text"
                className="registrar-control"
                placeholder="Ej. Pago de sueldo, comida..."
                value={concepto}
                onChange={(e) => setConcepto(e.target.value)}
                maxLength={100}
                required
              />

            </div>

            {/* Cantidad */}
            <div className="registrar-grupo">

              <label
                htmlFor="cantidad"
                className="registrar-label"
              >
                <i className="bi bi-currency-dollar"></i>
                Cantidad (MXN)
              </label>

              <div className="registrar-cantidad">

                <span>$</span>

                <input
                  id="cantidad"
                  type="number"
                  className="registrar-control"
                  placeholder="0.00"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />

                <span>MXN</span>

              </div>
            </div>

            {/* Fecha */}
            <div className="registrar-grupo">

              <label
                htmlFor="fecha"
                className="registrar-label"
              >
                <i className="bi bi-calendar3"></i>
                Fecha
              </label>

              <input
                id="fecha"
                type="date"
                className="registrar-control"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
              />

            </div>

            {/* Mensaje de validación */}
            {mensaje && (
              <div
                className="registrar-error"
                role="alert"
              >
                <i className="bi bi-exclamation-circle"></i>
                {mensaje}
              </div>
            )}

            {/* Botón para guardar */}
            <button
              type="submit"
              className="registrar-guardar"
            >
              <i className="bi bi-check-circle"></i>
              Guardar movimiento
            </button>

          </form>
        </div>
      </section>
    </main>
  );
}
