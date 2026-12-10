
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import {
  FaClipboardList,
  FaTools,
  FaBell,
  FaBoxes,
  FaUsers,
  FaChartBar,
} from 'react-icons/fa'

const dashboardContent = {
  REPORTER: {
    title: 'Reporter Dashboard',
    description: 'Report broken items and follow the progress of your reports.',
    cards: [
      {
        title: 'Submit an Issue',
        description: 'Report a broken or faulty asset.',
        icon: FaClipboardList,
        path: '/reports',
      },
      {
        title: 'Track Reports',
        description: 'Check the progress of your submitted reports.',
        icon: FaTools,
        path: '/reports',
      },
      {
        title: 'Notifications',
        description: 'See updates about your reports.',
        icon: FaBell,
        path: '/notifications',
      },
    ],
  },

  SUPERVISOR: {
    title: 'Supervisor Dashboard',
    description: 'Review reports and coordinate maintenance activities.',
    cards: [
      {
        title: 'Review Reports',
        description: 'Review, approve or reject reported issues.',
        icon: FaClipboardList,
        path: '/reports',
      },
      {
        title: 'Assignments',
        description: 'Assign technicians to approved issues.',
        icon: FaUsers,
        path: '/assignments',
      },
      {
        title: 'Assets',
        description: 'View institutional assets.',
        icon: FaBoxes,
        path: '/assets',
      },
      {
        title: 'Analytics',
        description: 'Monitor maintenance performance.',
        icon: FaChartBar,
        path: '/analytics',
      },
    ],
  },

  TECHNICIAN: {
    title: 'Technician Dashboard',
    description: 'Manage your assigned issues and record maintenance work.',
    cards: [
      {
        title: 'My Assignments',
        description: 'View issues assigned to you.',
        icon: FaClipboardList,
        path: '/assignments',
      },
      {
        title: 'Maintenance Activities',
        description: 'Record work performed on assets.',
        icon: FaTools,
        path: '/maintenance',
      },
      {
        title: 'Notifications',
        description: 'See new assignments and updates.',
        icon: FaBell,
        path: '/notifications',
      },
    ],
  },

  ADMINISTRATOR: {
    title: 'Administrator Dashboard',
    description: 'Oversee the institution’s asset maintenance system.',
    cards: [
      {
        title: 'Reports',
        description: 'Oversee reported issues.',
        icon: FaClipboardList,
        path: '/reports',
      },
      {
        title: 'Assignments',
        description: 'Monitor technician assignments.',
        icon: FaUsers,
        path: '/assignments',
      },
      {
        title: 'Assets',
        description: 'View institutional assets.',
        icon: FaBoxes,
        path: '/assets',
      },
      {
        title: 'Maintenance',
        description: 'Monitor maintenance activities.',
        icon: FaTools,
        path: '/maintenance',
      },
      {
        title: 'Analytics',
        description: 'Review system performance.',
        icon: FaChartBar,
        path: '/analytics',
      },
    ],
  },
}

function DashboardPage() {
  const { user } = useAuth()
  const content = dashboardContent[user?.role]

  if (!content) {
    return <p>Your account role is not recognised.</p>
  }

  return (
    <div className="dashboard-overview">
      <div className="welcome-section">
        <h1>Hello, {user.first_name || user.username}!</h1>
        <p>{content.description}</p>
      </div>

      <h2>{content.title}</h2>

      <div className="dashboard-cards">
        {content.cards.map((card) => {
          const Icon = card.icon

          return (
            <Link
              to={card.path}
              className="dashboard-card"
              key={card.title}
            >
              <div className="card-icon">
                <Icon />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default DashboardPage