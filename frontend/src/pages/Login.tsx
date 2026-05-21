import { Link, Navigate } from 'react-router-dom'
import { LoginForm } from '../components/LoginForm'
import { useAuth } from '../hooks/useAuth'

export function Login() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return <div>Loading...</div>
  if (isAuthenticated) return <Navigate to="/dashboard" />

  return (
    <div>
      <LoginForm />
      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  )
}
