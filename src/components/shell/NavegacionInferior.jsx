// Navegación principal adaptable ubicada en la parte inferior.
import { NavLink } from 'react-router'

const enlaces = [
  { to: '/', texto: 'Resumen', icono: 'bi bi-speedometer2' },
  { to: '/registrar', texto: 'Registrar', icono: 'bi bi-plus-circle' },
  { to: '/movimientos', texto: 'Movimientos', icono: 'bi bi-receipt' },
  { to: '/perfil', texto: 'Perfil', icono: 'bi bi-person-circle' },
]

export default function NavegacionInferior() {
  return (
    <nav className="shell-nav" aria-label="Navegación principal">
      {enlaces.map(({ to, texto, icono }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => (isActive ? 'activo' : '')}
        >
          <i className={icono} aria-hidden="true"></i>
          {texto}
        </NavLink>
      ))}
    </nav>
  )
}