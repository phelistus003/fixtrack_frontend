
import { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function ReportsPage() {
  const { user } = useAuth()

  const [reports, setReports] = useState([])
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    asset: '',
    title: '',
    description: '',
    severity: 'MEDIUM',
  })

  const isReporter = user?.role === 'REPORTER'
  const isSupervisor = user?.role === 'SUPERVISOR'

  const loadReports = async () => {
    const response = await api.get('reports/')
    setReports(Array.isArray(response.data) ? response.data : response.data.results || [])
  }

  const loadAssets = async () => {
    const response = await api.get('assets/')
    setAssets(Array.isArray(response.data) ? response.data : response.data.results || [])
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError('')

        await loadReports()

        if (isReporter) {
          await loadAssets()
        }
      } catch (err) {
        setError('Unable to load reports. Please refresh and try again.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [isReporter])

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    setMessage('')

    try {
      await api.post('reports/', form)

      setForm({
        asset: '',
        title: '',
        description: '',
        severity: 'MEDIUM',
      })

      setMessage('Your report has been submitted successfully.')
      await loadReports()
    } catch (err) {
      const data = err.response?.data
      setError(
        data?.error ||
        (data ? JSON.stringify(data) : 'Unable to submit report.')
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleDecision = async (reportId, decision) => {
    setError('')
    setMessage('')

    try {
      await api.post(`reports/${reportId}/${decision}/`)
      setMessage(`Report ${decision === 'approve' ? 'approved' : 'rejected'} successfully.`)
      await loadReports()
    } catch (err) {
      setError(
        err.response?.data?.error ||
        `Unable to ${decision} this report.`
      )
    }
  }

  if (loading) {
    return <p>Loading reports...</p>
  }

  return (
    <section className="module-page">
      <div className="module-heading">
        <div>
          <h1>Reports</h1>
          <p>Manage reported broken and faulty assets.</p>
        </div>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {isReporter && (
        <div className="module-panel">
          <h2>Submit a New Report</h2>

          <form className="report-form" onSubmit={handleSubmit}>
            <label htmlFor="asset">Select Asset</label>
            <select
              id="asset"
              name="asset"
              value={form.asset}
              onChange={handleChange}
              required
            >
              <option value="">Choose an asset</option>
              {assets.map((asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.asset_number} - {asset.name}
                </option>
              ))}
            </select>

            <label htmlFor="title">Issue Title</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Projector not displaying"
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the problem..."
              rows="4"
              required
            />

            <label htmlFor="severity">Severity</label>
            <select
              id="severity"
              name="severity"
              value={form.severity}
              onChange={handleChange}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </div>
      )}

      <div className="module-panel">
        <h2>{isReporter ? 'My Submitted Reports' : 'Reported Issues'}</h2>

        {reports.length === 0 ? (
          <p>No reports available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Asset</th>
                  <th>Severity</th>
                  <th>Status</th>
                  {isSupervisor && <th>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.title}</td>
                    <td>{report.asset}</td>
                    <td>
                      <span className={`severity ${report.severity?.toLowerCase()}`}>
                        {report.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`status ${report.status?.toLowerCase()}`}>
                        {report.status?.replaceAll('_', ' ')}
                      </span>
                    </td>

                    {isSupervisor && (
                      <td>
                        {report.status === 'PENDING' ? (
                          <div className="table-actions">
                            <button
                              className="approve-button"
                              onClick={() => handleDecision(report.id, 'approve')}
                            >
                              Approve
                            </button>
                            <button
                              className="reject-button"
                              onClick={() => handleDecision(report.id, 'reject')}
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          '—'
                        )}
                      </td>
                    )}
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

export default ReportsPage
