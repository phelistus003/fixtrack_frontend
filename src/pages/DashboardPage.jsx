
import { useAuth } from '../context/AuthContext'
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
      { title: 'Submit an Issue', description: 'Report a broken or faulty asset.', icon: FaClipboardList },
      { title: 'Track Reports', description: 'Check the progress of your submitted reports.', icon: FaTools },
      { title: 'Notifications', description: 'See updates about your reports.', icon: FaBell },
    ],
  },

  SUPERVISOR: {
    title: 'Supervisor Dashboard',
    description: 'Review reports and coordinate maintenance activities.',
    cards: [
      { title: 'Review Reports', description: 'Review, approve or reject reported issues.', icon: FaClipboardList },
      { title: 'Assignments', description: 'Assign technicians to approved issues.', icon: FaUsers },
      { title: 'Assets', description: 'View institutional assets.', icon: FaBoxes },
      { title: 'Analytics', description: 'Monitor maintenance performance.', icon: FaChartBar },
    ],
  },

  TECHNICIAN: {
    title: 'Technician Dashboard',
    description: 'Manage your assigned issues and record maintenance work.',
    cards: [
      { title: 'My Assignments', description: 'View issues assigned to you.', icon: FaClipboardList },
      { title: 'Maintenance Activities', description: 'Record work performed on assets.', icon: FaTools },
      { title: 'Notifications', description: 'See new assignments and updates.', icon: FaBell },
    ],
  },

  ADMINISTRATOR: {
    title: 'Administrator Dashboard',
    description: 'Oversee the institution’s asset maintenance system.',
    cards: [
      { title: 'Reports', description: 'Oversee reported issues.', icon: FaClipboardList },
      { title: 'Assignments', description: 'Monitor technician assignments.', icon: FaUsers },
      { title: 'Assets', description: 'View institutional assets.', icon: FaBoxes },
      { title: 'Maintenance', description: 'Monitor maintenance activities.', icon: FaTools },
      { title: 'Analytics', description: 'Review system performance.', icon: FaChartBar },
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
            <article className="dashboard-card" key={card.title}>
              <div className="card-icon">
                <Icon />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default DashboardPage
