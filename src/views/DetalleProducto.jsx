// Consulta y muestra la información detallada de un producto.
import { useParams, Link } from 'react-router';
import { useProducto } from '../hooks/useProductos';
import {
  Cargando,
  ErrorCarga,
  Vacio,
} from '../components/Estados';

export default function DetalleProducto() {
  const { id } = useParams();

  const {
    cargando,
    datos,
    error,
    reintentar,
  } = useProducto(id);

  // Obtener el producto y el origen de los datos
  const producto = datos?.producto;
  const origen = datos?.origen;

  // Estado de carga
  if (cargando) {
    return (
      <>
        <Cargando />
      </>
    );
  }

  // Estado de error
  if (error) {
    return (
      <>
        <ErrorCarga
          mensaje={error.message}
          onReintentar={reintentar}
        />
      </>
    );
  }

  // Producto inexistente
  if (!producto) {
    return (
      <>
        <Vacio texto="Ese producto no existe." />
      </>
    );
  }

  // Producto encontrado
  return (
    <>
      <section className="vista-actual">
        <h1>{producto.titulo}</h1>

        {origen === 'cache' && (
          <div className="alert alert-info" role="alert">
            Estás consultando los datos guardados en este dispositivo.
            No hay conexión a Internet.
          </div>
        )}

        {producto.imagen && (
          <img
            src={producto.imagen}
            alt={producto.titulo}
            style={{
              width: '220px',
              height: '220px',
              objectFit: 'contain',
            }}
          />
        )}

        <p>{producto.descripcion}</p>

        <p>
          <strong>Precio:</strong> ${producto.precio}
        </p>

        <p>
          <strong>Categoría:</strong> {producto.categoria}
        </p>

        <p>
          <strong>Marca:</strong> {producto.marca}
        </p>

        <Link to="/productos" className="btn btn-outline-success">
          Volver a productos
        </Link>
      </section>
    </>
  );
}
