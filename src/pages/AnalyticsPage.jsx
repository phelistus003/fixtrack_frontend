
import { useEffect, useState } from 'react'
import api from '../services/api'

function AnalyticsPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get('analytics/dashboard/')
        setData(response.data)
      } catch (err) {
        setError(
          err.response?.status === 403
            ? 'You do not have permission to view analytics.'
            : 'Failed to load analytics.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  const formatDuration = (seconds) => {
    if (seconds === null || seconds === undefined) return 'N/A'

    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)

    return `${hours}h ${minutes}m`
  }

  const renderBars = (items, labelKey) => {
    if (!items?.length) return <p>No data available.</p>

    const max = Math.max(...items.map((item) => item.total || 0), 1)

    return items.map((item, index) => (
      <div className="analytics-bar-item" key={index}>
        <div className="analytics-bar-label">
          <span>{item[labelKey] || 'Unspecified'}</span>
          <strong>{item.total}</strong>
        </div>

        <div className="analytics-bar-track">
          <div
            className="analytics-bar-fill"
            style={{
              width: `${((item.total || 0) / max) * 100}%`,
            }}
          />
        </div>
      </div>
    ))
  }

  if (loading) {
    return <div className="module-page"><p>Loading analytics...</p></div>
  }

  if (error) {
    return <div className="module-page"><p className="error-message">{error}</p></div>
  }

  if (!data) return null

  const summary = data.summary || {}

  const cards = [
    { label: 'Total Issues', value: summary.total_issues ?? 0 },
    { label: 'Pending', value: summary.pending ?? 0 },
    { label: 'Assigned', value: summary.assigned ?? 0 },
    { label: 'In Progress', value: summary.in_progress ?? 0 },
    { label: 'Resolved', value: summary.resolved ?? 0 },
    { label: 'Rejected', value: summary.rejected ?? 0 },
  ]

  return (
    <div className="module-page">
      <div className="module-heading">
        <div>
          <h1>Analytics</h1>
          <p>Overview of FIXTRACK performance and maintenance activity.</p>
        </div>
      </div>

      <div className="analytics-summary">
        {cards.map((card) => (
          <div className="analytics-card" key={card.label}>
            <span>{card.label}</span>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <div className="analytics-summary">
        <div className="analytics-card">
          <span>Overdue Issues</span>
          <h2>{data.overdue_issues ?? 0}</h2>
        </div>

        <div className="analytics-card">
          <span>Average Resolution Time</span>
          <h2>{formatDuration(data.average_resolution_time_seconds)}</h2>
        </div>
      </div>

      <div className="analytics-grid">
        <section className="module-panel">
          <h2>Issues by Status</h2>
          {renderBars(data.issues_by_status, 'status')}
        </section>

        <section className="module-panel">
          <h2>Issues by Severity</h2>
          {renderBars(data.issues_by_severity, 'severity')}
        </section>

        <section className="module-panel">
          <h2>Reports by Department</h2>
          {renderBars(
            data.reports_by_department,
            'asset__department__name'
          )}
        </section>

        <section className="module-panel">
          <h2>Technician Workload</h2>

          {data.technician_workload?.length ? (
            data.technician_workload.map((technician, index) => (
              <div className="analytics-bar-item" key={index}>
                <div className="analytics-bar-label">
                  <span>{technician.technician__username}</span>
                  <strong>{technician.assigned_issues} issues</strong>
                </div>
              </div>
            ))
          ) : (
            <p>No technician workload data available.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default AnalyticsPage
