// Página mostrada cuando la ruta no corresponde a ninguna vista.
export default function NoEncontrado({ volverInicio }) {
  return (
    <section
      className="vista-actual pagina-no-encontrada d-flex align-items-center justify-content-center"
      style={{
        minHeight: '75vh',
        padding: '24px',
        background: '#f4f7f5',
      }}
    >
      <div
        className="text-center bg-white rounded-4 shadow-sm p-4 p-md-5"
        style={{
          maxWidth: '480px',
          width: '100%',
        }}
      >
        <div
          className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-4"
          style={{
            width: '100px',
            height: '100px',
            background: '#e8f0eb',
            color: '#1e4938',
          }}
        >
          <i
            className="bi bi-search"
            style={{ fontSize: '2.8rem' }}
          ></i>
        </div>

        <p
          className="small fw-bold mb-2"
          style={{
            color: '#1e4938',
            letterSpacing: '2px',
          }}
        >
          ERROR 404
        </p>

        <h2 className="fw-bold mb-3" style={{ color: '#26352d' }}>
          ¡Ups! Página no encontrada
        </h2>

        <p className="text-secondary mb-4">
          Parece que la página que buscas no existe,
          fue movida o la dirección que ingresaste no es correcta.
        </p>

        <button
          type="button"
          onClick={volverInicio}
          className="btn text-white rounded-3 px-4 py-2 fw-semibold"
          style={{ background: '#1e4938', border: 'none' }}
        >
          <i className="bi bi-house-door me-2"></i>
          Volver al inicio
        </button>
      </div>
    </section>
  )
}
