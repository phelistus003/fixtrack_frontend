
import { Link } from 'react-router-dom'
import {
  FiClipboard,
  FiUsers,
  FiTool,
  FiBarChart2,
  FiCheckCircle,
  FiArrowRight,
  FiMenu,
  FiX,
  FiBell,
  FiMonitor,
  FiActivity,
} from 'react-icons/fi'
import { useState } from 'react'
import './LandingPage.css'

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)

  const features = [
    {
      icon: <FiClipboard />,
      title: 'Issue Reporting',
      description: 'Report damaged institutional assets quickly and easily.',
    },
    {
      icon: <FiUsers />,
      title: 'Technician Assignment',
      description: 'Assign maintenance tasks to the right technicians.',
    },
    {
      icon: <FiTool />,
      title: 'Maintenance Tracking',
      description: 'Record repair activities and monitor progress.',
    },
    {
      icon: <FiBarChart2 />,
      title: 'Performance Insights',
      description: 'Monitor maintenance activities and system performance.',
    },
  ]

  const steps = [
    { icon: <FiClipboard />, title: 'Report', text: 'Report a broken asset.' },
    { icon: <FiCheckCircle />, title: 'Approve', text: 'Review and validate the report.' },
    { icon: <FiUsers />, title: 'Assign', text: 'Assign the task to a technician.' },
    { icon: <FiTool />, title: 'Resolve', text: 'Complete and record the repair.' },
  ]

  return (
    <div className="landing-page">
      <header className="landing-header">
        <Link to="/" className="landing-brand">
          <img src="/fixtrack-logo.png" alt="FIXTRACK - Report. Track. Resolve." />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={menuOpen ? 'landing-nav open' : 'landing-nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <Link to="/login" className="nav-login">
            Login <FiArrowRight />
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="hero-badge">
              <FiActivity /> SMARTER MAINTENANCE
            </span>

            <h1>
              Keeping Institutions Running,
              <span> One Repair at a Time.</span>
            </h1>

            <p>
              A centralised platform for reporting, assigning, monitoring
              and resolving institutional asset maintenance issues.
            </p>

            <div className="hero-actions">
              <Link to="/login" className="primary-btn">
                Get Started <FiArrowRight />
              </Link>
              <a href="#features" className="secondary-btn">
                Explore Features
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="/technician-hero.png"
              alt="FIXTRACK maintenance technician"
            />
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <span>ABOUT FIXTRACK</span>
            <h2>Maintenance Made Simpler</h2>
            <p>
              FIXTRACK helps institutions manage asset maintenance through
              an organised and transparent process.
            </p>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Everything Maintenance Needs</h2>
            <p>Powerful features to keep institutional assets in good condition.</p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section">
          <div className="section-heading">
            <span>SIMPLE AND ORGANISED</span>
            <h2>How FIXTRACK Works</h2>
          </div>

          
<div className="workflow-grid">
  {steps.map((step, index) => (
    <div className="workflow-item" key={index}>
      <div className="workflow-step">
        <div className="workflow-icon">{step.icon}</div>
        <h3>{index + 1}. {step.title}</h3>
        <p>{step.text}</p>
      </div>

      {index !== steps.length - 1 && (
        <div className="workflow-arrow">
          <FiArrowRight />
        </div>
      )}
    </div>
  ))}
</div>

        </section>

        <section className="dashboard-section">
          <div className="dashboard-preview">
            <div className="preview-sidebar">
              <img src="/fixtrack-logo.png" alt="FIXTRACK" />
              <span><FiMonitor /> Dashboard</span>
              <span><FiClipboard /> Reports</span>
              <span><FiUsers /> Assignments</span>
              <span><FiTool /> Maintenance</span>
              <span><FiBell /> Notifications</span>
              <span><FiBarChart2 /> Analytics</span>
            </div>

            <div className="preview-main">
              <div className="preview-topbar">
                <strong>Dashboard Overview</strong>
                <FiBell />
              </div>

              <h3>Maintenance Management</h3>

              <div className="preview-cards">
                <div><span>Total Issues</span><strong>Reports</strong></div>
                <div><span>Resolved</span><strong>Completed</strong></div>
                <div><span>In Progress</span><strong>Ongoing</strong></div>
              </div>

              <div className="preview-activity">
                <strong>Track every maintenance request</strong>
                <p>Monitor reports, assignments and repair progress in one place.</p>
                <div className="activity-line"><span /></div>
                <div className="activity-line"><span /></div>
                <div className="activity-line"><span /></div>
              </div>
            </div>
          </div>

          <div className="dashboard-description">
            <span className="dashboard-label">ONE CONNECTED PLATFORM</span>
            <h2>Stay in Control of Every Repair</h2>
            <p>
              Follow maintenance requests from initial reporting
              through assignment and resolution.
            </p>
            <ul>
              <li><FiCheckCircle /> Track issue status</li>
              <li><FiCheckCircle /> Monitor repair progress</li>
              <li><FiCheckCircle /> Keep maintenance records</li>
            </ul>
            <Link to="/login" className="primary-btn">
              View FIXTRACK <FiArrowRight />
            </Link>
          </div>
        </section>

        <section className="cta-section">
          <div>
            <h2>Maintenance Made Accountable.</h2>
            <p>Report. Track. Resolve. All in one place.</p>
          </div>
          <Link to="/login" className="cta-button">
            Get Started Today <FiArrowRight />
          </Link>
        </section>
      </main>

      <footer className="landing-footer" id="contact">
        <div className="footer-brand">
          <img src="/fixtrack-logo.png" alt="FIXTRACK" />
          <p>Smarter Institutional Asset Maintenance</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} FIXTRACK. All rights reserved.
          <span>Asset Maintenance Management System</span>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
