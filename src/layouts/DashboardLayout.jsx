
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FaTachometerAlt,
  FaClipboardList,
  FaTools,
  FaBell,
  FaBoxes,
  FaChartBar,
  FaUsers,
  FaSignOutAlt,
  FaBars,
  //FaUserCog,
} from 'react-icons/fa'

const navigation = {
  REPORTER: [
    { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt },
    { label: 'My Reports', path: '/reports', icon: FaClipboardList },
    { label: 'Notifications', path: '/notifications', icon: FaBell },
  ],
  SUPERVISOR: [
    { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt },
    { label: 'Reports', path: '/reports', icon: FaClipboardList },
    { label: 'Assignments', path: '/assignments', icon: FaUsers },
    { label: 'Assets', path: '/assets', icon: FaBoxes },
    { label: 'Notifications', path: '/notifications', icon: FaBell },
    { label: 'Analytics', path: '/analytics', icon: FaChartBar },
    { label: 'Maintenance', path: '/maintenance', icon: FaTools },
  
  ],
  TECHNICIAN: [
    { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt },
    { label: 'My Assignments', path: '/assignments', icon: FaClipboardList },
    { label: 'Maintenance', path: '/maintenance', icon: FaTools },
    { label: 'Notifications', path: '/notifications', icon: FaBell },
  ],
  ADMINISTRATOR: [
    { label: 'Dashboard', path: '/dashboard', icon: FaTachometerAlt },
    //{ label: 'User Management', path: '/users', icon: FaUserCog },
    { label: 'Reports', path: '/reports', icon: FaClipboardList },
    { label: 'Assignments', path: '/assignments', icon: FaUsers },
    { label: 'Assets', path: '/assets', icon: FaBoxes },
    { label: 'Maintenance', path: '/maintenance', icon: FaTools },
    { label: 'Notifications', path: '/notifications', icon: FaBell },
    { label: 'Analytics', path: '/analytics', icon: FaChartBar },
    
  ],
}

function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menu = navigation[user?.role] || []

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-layout">
            {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
        <div className="sidebar-brand">
  <img
    src="/fixtrack-logo.png"
    alt="FIXTRACK Logo"
    className="sidebar-logo"
  />
  <span>Report. Track. Resolve.</span>
</div>

        <nav className="sidebar-nav">
          {menu.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                <Icon />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <button
              type="button"
              className="sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle navigation"
            >
              <FaBars />
            </button>
            <h3>FIXTRACK Dashboard</h3>
          </div>

         
<div className="profile-dropdown-container">
  <button
    type="button"
    className="user-info"
    onClick={() => setProfileOpen(!profileOpen)}
  >
    <div className="user-avatar">
      {(user?.first_name || user?.username || 'U')[0].toUpperCase()}
    </div>

    <div>
      <strong>{user?.first_name || user?.username}</strong>
      <span>{user?.role}</span>
    </div>

    <span className="dropdown-arrow">
      {profileOpen ? '▲' : '▼'}
    </span>
  </button>

  {profileOpen && (
    <div className="profile-dropdown">
      <div className="profile-dropdown-header">
        <div className="user-avatar large-avatar">
          {(user?.first_name || user?.username || 'U')[0].toUpperCase()}
        </div>

        <h3>{user?.first_name || user?.username}</h3>
        <span>{user?.role}</span>
      </div>

      <NavLink
        to="/profile"
        className="profile-dropdown-link"
        onClick={() => setProfileOpen(false)}
      >
        My Profile
      </NavLink>

      <button
        className="profile-dropdown-logout"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        Sign Out
      </button>
    </div>
  )}
</div>

          
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
