
import { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function MaintenancePage() {
  const { user } = useAuth()

  const [activities, setActivities] = useState([])
  const [resolutions, setResolutions] = useState([])
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [selectedIssue, setSelectedIssue] = useState('')
  const [actionTaken, setActionTaken] = useState('')
  const [summary, setSummary] = useState('')

  const isTechnician = user?.role === 'TECHNICIAN'

  const getList = (data) =>
    Array.isArray(data) ? data : data.results || []

  const loadData = async () => {
    const requests = [
      api.get('maintenance/'),
      api.get('resolutions/')
    ]

    if (isTechnician) {
      requests.push(api.get('reports/'))
    }

    const responses = await Promise.all(requests)

    setActivities(getList(responses[0].data))
    setResolutions(getList(responses[1].data))

    if (isTechnician) {
      setReports(getList(responses[2].data))
    }
  }

  useEffect(() => {
    const initialize = async () => {
      try {
        setLoading(true)
        setError('')
        await loadData()
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          'Unable to load maintenance records.'
        )
      } finally {
        setLoading(false)
      }
    }

    initialize()
  }, [user?.role])

  const handleMaintenanceSubmit = async (event) => {
    event.preventDefault()

    if (!selectedIssue || !actionTaken.trim()) {
      setError('Select an issue and describe the work performed.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await api.post(
        `reports/${selectedIssue}/maintenance/`,
        { action_taken: actionTaken }
      )

      setActionTaken('')
      setMessage('Maintenance activity recorded successfully.')

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.detail ||
        'Unable to record maintenance activity.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleResolve = async (event) => {
    event.preventDefault()

    if (!selectedIssue || !summary.trim()) {
      setError('Select an issue and enter a resolution summary.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setMessage('')

      await api.post(
        `reports/${selectedIssue}/resolve/`,
        { summary }
      )

      setSummary('')
      setSelectedIssue('')
      setMessage('Issue resolved successfully.')

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.detail ||
        'Unable to resolve this issue.'
      )
    } finally {
      setSaving(false)
    }
  }

  const getIssueLabel = (issueId) => {
    const report = reports.find(
      item => item.id === Number(issueId)
    )

    return report
      ? `#${report.id} - ${report.title}`
      : `Issue #${issueId}`
  }

  const getIssueId = (record) =>
    typeof record.issue === 'object'
      ? record.issue.id
      : record.issue

  if (loading) return <p>Loading maintenance records...</p>

  const activeReports = reports.filter(report =>
    ['ASSIGNED', 'IN_PROGRESS'].includes(report.status)
  )

  return (
    <section className="module-page">
      <div className="module-heading">
        <div>
          <h1>Maintenance</h1>
          <p>Record maintenance work and track resolved issues.</p>
        </div>
      </div>

      {message && (
        <div className="success-message">{message}</div>
      )}

      {error && (
        <div className="error-message">{error}</div>
      )}

      {isTechnician && (
        <>
          <div className="module-panel">
            <h2>Record Maintenance Activity</h2>

            <form
              className="report-form"
              onSubmit={handleMaintenanceSubmit}
            >
              <label htmlFor="maintenance-issue">
                Select Assigned Issue
              </label>

              <select
                id="maintenance-issue"
                value={selectedIssue}
                onChange={event => setSelectedIssue(event.target.value)}
                required
              >
                <option value="">Choose an issue</option>

                {activeReports.map(report => (
                  <option key={report.id} value={report.id}>
                    #{report.id} - {report.title}
                  </option>
                ))}
              </select>

              <label htmlFor="action-taken">
                Work Performed
              </label>

              <textarea
                id="action-taken"
                rows="4"
                value={actionTaken}
                onChange={event => setActionTaken(event.target.value)}
                placeholder="Describe the maintenance work performed..."
                required
              />

              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Record Activity'}
              </button>
            </form>
          </div>

          <div className="module-panel">
            <h2>Resolve an Issue</h2>

            <form className="report-form" onSubmit={handleResolve}>
              <label htmlFor="resolution-issue">
                Select Issue
              </label>

              <select
                id="resolution-issue"
                value={selectedIssue}
                onChange={event => setSelectedIssue(event.target.value)}
                required
              >
                <option value="">Choose an issue</option>

                {activeReports.map(report => (
                  <option key={report.id} value={report.id}>
                    #{report.id} - {report.title}
                  </option>
                ))}
              </select>

              <label htmlFor="resolution-summary">
                Resolution Summary
              </label>

              <textarea
                id="resolution-summary"
                rows="4"
                value={summary}
                onChange={event => setSummary(event.target.value)}
                placeholder="Explain how the issue was resolved..."
                required
              />

              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Resolve Issue'}
              </button>
            </form>
          </div>
        </>
      )}

      <div className="module-panel">
        <h2>Maintenance Activity Records</h2>

        {activities.length === 0 ? (
          <p>No maintenance activities recorded yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>Work Performed</th>
                  <th>Technician</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {activities.map(activity => (
                  <tr key={activity.id}>
                    <td>#{getIssueId(activity)}</td>
                    <td>{activity.action_taken}</td>
                    <td>
                      {typeof activity.technician === 'object'
                        ? activity.technician.username
                        : `Technician #${activity.technician}`}
                    </td>
                    <td>
                      {activity.created_at
                        ? new Date(activity.created_at).toLocaleDateString()
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="module-panel">
        <h2>Resolution Records</h2>

        {resolutions.length === 0 ? (
          <p>No resolved issues yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>Summary</th>
                  <th>Resolved Date</th>
                </tr>
              </thead>

              <tbody>
                {resolutions.map(resolution => (
                  <tr key={resolution.id}>
                    <td>#{getIssueId(resolution)}</td>
                    <td>{resolution.summary}</td>
                    <td>
                      {resolution.resolved_at
                        ? new Date(resolution.resolved_at).toLocaleDateString()
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default MaintenancePage
