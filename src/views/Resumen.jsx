// Muestra ingresos, gastos, disponible y movimientos recientes.
import useMovimientos from '../hooks/useMovimientos';

export default function Resumen() {
  const { movimientos, ingresos, gastos, disponible } = useMovimientos();

  // Obtener los últimos cinco movimientos según su momento de registro
  const recientes = [...movimientos]
  .sort((a, b) => {
    const fechaA = a.creadoEn?.toMillis?.() ?? 0;
    const fechaB = b.creadoEn?.toMillis?.() ?? 0;

    return fechaB - fechaA;
  })
  .slice(0, 5);

  // Formato de moneda mexicana
  const formatoDinero = (cantidad) => {
    return cantidad.toLocaleString('es-MX', {
      style: 'currency',
      currency: 'MXN',
    });
  };

  // Convertir la fecha al formato día/mes/año
  const formatoFecha = (fecha) => {
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio}`;
  };

  return (
    <>
      <section className="vista-actual">
        <h1>Resumen</h1>
        <p>Consulta el estado de tus finanzas personales.</p>

        <div className="tarjetas-resumen">
          <article className="tarjeta-financiera ingreso">
            <i className="bi bi-graph-up-arrow icono-ingreso"></i>
            <h3>Ingresos</h3>
            <p>{formatoDinero(ingresos)}</p>
          </article>

          <article className="tarjeta-financiera gasto">
            <i className="bi bi-graph-down-arrow icono-gasto"></i>
            <h3>Gastos</h3>
            <p>{formatoDinero(gastos)}</p>
          </article>

          <article className="tarjeta-financiera disponible">
            <i className="bi bi-wallet2"></i>
            <h3>Dinero disponible</h3>
            <p>{formatoDinero(disponible)}</p>
            <small>Ingresos menos gastos</small>
          </article>
        </div>

        <div className="area-contenido movimientos-recientes">
          <h3>
            <i className="bi bi-clock-history me-2"></i>
            Movimientos recientes
          </h3>

          {recientes.length === 0 ? (
            <div className="estado-vacio">
              <i className="bi bi-journal-plus" aria-hidden="true"></i>
              <p>Todavía no tienes movimientos registrados.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Concepto</th>
                    <th>Fecha</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>

                <tbody>
                  {recientes.map((movimiento) => (
                    <tr key={movimiento.id}>
                      <td>
                        <span className={
                          movimiento.tipo === 'ingreso'
                            ? 'badge tipo-movimiento tipo-movimiento--ingreso'
                            : 'badge tipo-movimiento tipo-movimiento--gasto'
                        }>
                          {movimiento.tipo === 'ingreso' ? 'Ingreso' : 'Gasto'}
                        </span>
                      </td>

                      <td>{movimiento.concepto}</td>

                      <td>{formatoFecha(movimiento.fecha)}</td>

                      <td className={
                        movimiento.tipo === 'ingreso'
                          ? 'text-success fw-bold'
                          : 'text-danger fw-bold'
                      }>
                        {movimiento.tipo === 'ingreso' ? '+' : '-'}
                        {formatoDinero(movimiento.cantidad)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}