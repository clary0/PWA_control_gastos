import { NavLink } from 'react-router'

const enlaces = [
  { to: '/', texto: 'Resumen', icono: '📊' },
  { to: '/registrar', texto: 'Registrar', icono: '➕' },
  { to: '/movimientos', texto: 'Movimientos', icono: '📋' },
  { to: '/perfil', texto: 'Perfil', iconoClassName: 'bi bi-person-circle' },
]

export default function NavegacionInferior() {
  return (
    <nav className="shell-nav" aria-label="Navegación principal">
      {enlaces.map(({ to, texto, icono, iconoClassName }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => (isActive ? 'activo' : '')}
        >
          <span aria-hidden="true">
            {iconoClassName ? (
              <i className={iconoClassName}></i>
            ) : (
              icono
            )}
          </span>
          {texto}
        </NavLink>
      ))}
    </nav>
  )
}
