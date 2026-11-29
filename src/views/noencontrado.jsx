export default function NoEncontrado({ volverInicio }) {
  return (
    <section className="vista-actual pagina-no-encontrada">
      <p className="etiqueta">CONTROL DE GASTOS PERSONALES</p>

      <div className="area-contenido">
        <h2>¡Ups! Esta página no existe</h2>
        <p>
         Parece que te has perdido. La página que buscas no está disponible o la dirección es incorrecta.
        </p>

        <button type="button" onClick={volverInicio}>
          Volver al inicio
        </button>
      </div>
    </section>
  )
}
