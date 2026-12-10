
import { useState } from 'react'
import { useNavigate, Navigate,Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


function LoginPage() {
  const { login, user, loading } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      await login(username, password)
      navigate('/dashboard')
    } catch {
      setError('Invalid username or password. Please try again.')
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
  <img
    src="/fixtrack-logo.png"
    alt="FIXTRACK Logo"
    className="login-logo"
  />
  <p>Asset Maintenance Management System</p>
</div>

        <h2>Welcome Back</h2>
        <p className="login-description">
          Sign in to access your FIXTRACK account.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Enter your username"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="register-prompt">
          Don't have an account? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
