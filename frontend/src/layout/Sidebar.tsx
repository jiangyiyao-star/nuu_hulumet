import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from './navConfig'

function navClass({ isActive }: { isActive: boolean }) {
  return `nav-item${isActive ? ' active' : ''}`
}

export function Sidebar() {
  return (
    <nav className="sidebar" aria-label="主导航">
      <div className="logo">
        <div className="logo-icon">⚡</div>
        <span className="logo-text">FISTULA AI</span>
      </div>
      <div className="nav-menu">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
      <div className="nav-footer">
        <div className="system-status">
          <div className="status-dot" />
          <span>系统运行中</span>
        </div>
        <div className="version">v1.0.0</div>
      </div>
    </nav>
  )
}
