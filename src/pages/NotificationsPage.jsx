
import { useEffect, useState } from 'react'
import api from '../services/api'

function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      const response = await api.get('notifications/')
      const data = response.data

      setNotifications(
        Array.isArray(data) ? data : data.results || []
      )
      setError('')
    } catch (err) {
      setError('Failed to load notifications.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const markAsRead = async (id) => {
    try {
      await api.post(`notifications/${id}/read/`)
      setSuccess('Notification marked as read.')
      await fetchNotifications()
    } catch (err) {
      setError('Could not mark notification as read.')
    }
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length

  return (
    <div className="module-page">
      <div className="module-heading">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated on reports, assignments and maintenance.</p>
        </div>
        <span className="notification-count">
          {unreadCount} unread
        </span>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {loading ? (
        <p>Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <div className="module-panel">
          <p>You have no notifications yet.</p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-item ${
                notification.is_read ? 'read' : 'unread'
              }`}
            >
              <div className="notification-content">
                <div className="notification-title">
                  <strong>
                    {(notification.notification_type || 'UPDATE')
                      .replaceAll('_', ' ')}
                  </strong>
                  <span className={notification.is_read ? 'read-label' : 'unread-label'}>
                    {notification.is_read ? 'Read' : 'Unread'}
                  </span>
                </div>

                <p>{notification.message}</p>

                <small>
                  {new Date(notification.created_at).toLocaleString()}
                </small>
              </div>

              {!notification.is_read && (
                <button
                  className="approve-button"
                  onClick={() => markAsRead(notification.id)}
                >
                  Mark as read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NotificationsPage
