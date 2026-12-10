
import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

function RegisterPage() {
  const [formData, setFormData] = useState({
    admission_number: '',
    name: '',
    username: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      await api.post('register/', {
        admission_number: formData.admission_number.trim(),
        name: formData.name.trim(),
        username: formData.username.trim(),
        password: formData.password,
      })

      setSuccess('Account created successfully! You can now sign in.')

      setFormData({
        admission_number: '',
        name: '',
        username: '',
        password: '',
        confirmPassword: '',
      })
    } catch (error) {
      const data = error.response?.data

      if (data) {
        const messages = Object.values(data).flat()
        setError(messages.join(' '))
      } else {
        setError('Unable to connect to the server. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <h1>FIXTRACK</h1>
          <p>Asset Maintenance Management System</p>
        </div>

        <h2>Create Account</h2>

        <p className="login-description">
          Register to start using FIXTRACK.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="admission_number">Admission Number</label>
          <input
            id="admission_number"
            name="admission_number"
            type="text"
            value={formData.admission_number}
            onChange={handleChange}
            placeholder="Enter your admission number"
            required
          />

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="register-username">Username</label>
          <input
            id="register-username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            placeholder="Choose a username"
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            minLength="8"
            required
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
          />

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="register-prompt">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </section>
    </main>
  )
}

export default RegisterPage
