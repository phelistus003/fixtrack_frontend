
import { useEffect, useState } from 'react'
import api from '../services/api'

function ProfilePage() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('profile/')
        setProfile(response.data)
      } catch (err) {
        setError(
          err.response?.data?.detail || 'Unable to load your profile.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) {
    return <p>Loading profile...</p>
  }

  if (error) {
    return <p className="error-message">{error}</p>
  }

  if (!profile) {
    return <p>Profile information is unavailable.</p>
  }

  return (
    <div className="profile-page">
      <div className="welcome-section">
        <h1>My Profile</h1>
        <p>View your account information.</p>
      </div>

      <div className="profile-card">
        <div className="user-avatar profile-avatar">
          {(profile.first_name || profile.username || 'U')[0].toUpperCase()}
        </div>

        <h2>
          {profile.first_name} {profile.last_name}
        </h2>

        <p>{profile.role}</p>

        <div className="profile-details">
          <div>
            <strong>Username</strong>
            <span>{profile.username || 'Not provided'}</span>
          </div>

          <div>
            <strong>Admission Number</strong>
            <span>{profile.admission_number || 'Not provided'}</span>
          </div>

          <div>
            <strong>Email</strong>
            <span>{profile.email || 'Not provided'}</span>
          </div>

          <div>
            <strong>Department</strong>
            <span>
              {typeof profile.department === 'object'
                ? profile.department?.name || 'Not assigned'
                : profile.department || 'Not assigned'}
            </span>
          </div>

          <div>
            <strong>Account Role</strong>
            <span>{profile.role}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage