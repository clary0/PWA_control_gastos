// Marcador de carga mientras React descarga una vista diferida.
export default function ViewSkeleton() {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border text-success" aria-hidden="true"></div>
      <p className="text-secondary mt-3 mb-0">
        Cargando sección...
      </p>
    </div>
  )
}
