
import { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

function AssignmentsPage() {
  const { user } = useAuth()

  const [assignments, setAssignments] = useState([])
  const [reports, setReports] = useState([])
  const [technicians, setTechnicians] = useState([])
  const [selectedTechnicians, setSelectedTechnicians] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [savingId, setSavingId] = useState(null)

  const isSupervisor = user?.role === 'SUPERVISOR'
  const isAdministrator = user?.role === 'ADMINISTRATOR'

  const getList = (data) =>
    Array.isArray(data) ? data : data.results || []

  const loadData = async () => {
    const assignmentResponse = await api.get('assignments/')
    setAssignments(getList(assignmentResponse.data))

    if (isSupervisor || isAdministrator) {
      const [reportResponse, technicianResponse] = await Promise.all([
        api.get('reports/'),
        api.get('technicians/')
      ])

      setReports(getList(reportResponse.data))
      setTechnicians(getList(technicianResponse.data))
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
          'Unable to load assignments. Please refresh.'
        )
      } finally {
        setLoading(false)
      }
    }

    initialize()
  }, [user?.role])

  const handleTechnicianChange = (issueId, technicianId) => {
    setSelectedTechnicians(previous => ({
      ...previous,
      [issueId]: technicianId
    }))
  }

  const handleAssignment = async (issueId, isReassignment) => {
    const technicianId = selectedTechnicians[issueId]

    if (!technicianId) {
      setError('Please select a technician first.')
      return
    }

    try {
      setSavingId(issueId)
      setError('')
      setMessage('')

      const action = isReassignment ? 'reassign' : 'assign'

      await api.post(`reports/${issueId}/${action}/`, {
        technician: technicianId
      })

      setMessage(
        isReassignment
          ? 'Technician reassigned successfully.'
          : 'Technician assigned successfully.'
      )

      setSelectedTechnicians(previous => ({
        ...previous,
        [issueId]: ''
      }))

      await loadData()
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.detail ||
        'Unable to complete assignment.'
      )
    } finally {
      setSavingId(null)
    }
  }

  if (loading) return <p>Loading assignments...</p>

  const activeAssignments = assignments.filter(
    assignment => assignment.is_current
  )

  const assignedIssueIds = new Set(
    activeAssignments.map(assignment =>
      typeof assignment.issue === 'object'
        ? assignment.issue.id
        : assignment.issue
    )
  )

  const availableReports = reports.filter(report =>
    ['APPROVED', 'ASSIGNED'].includes(report.status)
  )

  const getTechnicianName = (assignment) => {
    if (assignment.technician_name) return assignment.technician_name
    if (typeof assignment.technician === 'object') {
      return assignment.technician.username
    }
    return `Technician #${assignment.technician}`
  }

  return (
    <section className="module-page">
      <div className="module-heading">
        <div>
          <h1>Assignments</h1>
          <p>Manage technician assignments and track allocated work.</p>
        </div>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {(isSupervisor || isAdministrator) && (
        <div className="module-panel">
          <h2>Assign Technicians</h2>

          {isAdministrator && (
            <p>
              You can view assignments here. Only supervisors can
              assign or reassign technicians.
            </p>
          )}

          {isSupervisor && availableReports.length === 0 && (
            <p>No approved reports are currently awaiting assignment.</p>
          )}

          {isSupervisor && availableReports.map(report => {
            const isAssigned = assignedIssueIds.has(report.id)

            return (
              <div className="assignment-item" key={report.id}>
                <div>
                  <h3>{report.title}</h3>
                  <p>
                    Report #{report.id} · Asset #{report.asset} · {report.severity}
                  </p>
                  <span className={`status ${report.status.toLowerCase()}`}>
                    {report.status.replaceAll('_', ' ')}
                  </span>
                </div>

                <div className="assignment-controls">
                  <select
                    value={selectedTechnicians[report.id] || ''}
                    onChange={event =>
                      handleTechnicianChange(report.id, event.target.value)
                    }
                  >
                    <option value="">Select technician</option>
                    {technicians.map(technician => (
                      <option key={technician.id} value={technician.id}>
                        {technician.username}
                      </option>
                    ))}
                  </select>

                  <button
                    disabled={savingId === report.id}
                    onClick={() => handleAssignment(report.id, isAssigned)}
                  >
                    {savingId === report.id
                      ? 'Saving...'
                      : isAssigned ? 'Reassign' : 'Assign'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="module-panel">
        <h2>Assignment Records</h2>

        {assignments.length === 0 ? (
          <p>No assignments found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>Technician</th>
                  <th>Assigned Date</th>
                  <th>Current</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map(assignment => (
                  <tr key={assignment.id}>
                    <td>
                      {typeof assignment.issue === 'object'
                        ? assignment.issue.title
                        : `Issue #${assignment.issue}`}
                    </td>
                    <td>{getTechnicianName(assignment)}</td>
                    <td>
                      {assignment.assigned_at
                        ? new Date(assignment.assigned_at).toLocaleDateString()
                        : '—'}
                    </td>
                    <td>{assignment.is_current ? 'Yes' : 'No'}</td>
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

export default AssignmentsPage
