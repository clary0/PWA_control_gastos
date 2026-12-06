// Lista los productos recuperados de la API o de IndexedDB.
import { useListaProductos } from '../hooks/useProductos';
import TarjetaProducto from '../components/TarjetaProducto';
import {
  Cargando,
  ErrorCarga,
  Vacio,
} from '../components/Estados';

export default function ListaProductos() {
  const {
    cargando,
    datos,
    error,
    reintentar,
  } = useListaProductos();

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

  // Obtener los productos
  const productos = datos?.productos ?? [];

  // Estado sin resultados
  if (!productos.length) {
    return (
      <>
        <Vacio />
      </>
    );
  }

  // Estado con datos
  return (
    <>
      <section className="vista-actual vista-actual--productos">
        <h1>Productos</h1>

        {/* Aviso cuando los datos vienen de IndexedDB */}
        {datos.origen === 'cache' && (
          <div className="alert alert-info" role="alert">
            Datos guardados: estás consultando la información
            almacenada en este dispositivo.
          </div>
        )}

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
          {productos.map((producto) => (
            <div className="col" key={producto.id}>
              <TarjetaProducto producto={producto} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
