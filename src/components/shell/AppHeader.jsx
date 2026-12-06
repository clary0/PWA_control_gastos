// Encabezado fijo con marca, instalación, red y sesión.
import { Link } from 'react-router'
import InstallButton from './InstallButton.jsx'
import NetworkBadge from './NetworkBadge.jsx'
import BarraSesion from '../BarraSesion.jsx'

export default function AppHeader({ enLinea }) {
  return (
    <header className="app-header navbar navbar-dark bg-gastos sticky-top">
      <div className="container flex-nowrap">
        <Link to="/" className="app-brand navbar-brand text-truncate">
          <img
            className="app-brand-icon"
            src="/pwa-192x192.png"
            alt=""
          />
          <span className="app-brand-name">Control de Gastos</span>
        </Link>

        <div className="app-header-actions d-flex align-items-center gap-2">
          <InstallButton />
          <NetworkBadge enLinea={enLinea} />
          <BarraSesion />
        </div>
      </div>
    </header>
  )
}