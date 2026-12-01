import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Restrict access to authenticated users only.
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute