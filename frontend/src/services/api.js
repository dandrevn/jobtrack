import { getToken } from './authStorage'

const API_BASE_URL = '/api'

// Shared function for communicating with the JobTrack backend.
async function apiRequest(endpoint, options = {}) {
  const token = getToken()

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,

      // Attach the token when the user is authenticated.
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.')
  }

  return data
}

export default apiRequest
