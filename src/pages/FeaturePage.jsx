
import { useLocation } from 'react-router-dom'

const titles = {
  '/reports': 'Reports',
  '/assignments': 'Assignments',
  '/assets': 'Assets',
  '/maintenance': 'Maintenance',
  '/notifications': 'Notifications',
  '/analytics': 'Analytics',
}

function FeaturePage() {
  const location = useLocation()
  const title = titles[location.pathname] || 'Module'

  return (
    <section>
      <h1>{title}</h1>
      <p>This module is being connected to the FIXTRACK API.</p>
    </section>
  )
}

export default FeaturePage
