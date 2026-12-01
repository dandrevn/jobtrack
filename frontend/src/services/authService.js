import apiRequest from './api'
import { saveToken, saveUser, removeToken } from './authStorage'

export async function login(credentials) {
  const data = await apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })

  // Save authentication data after successful login.
  saveToken(data.token)
  saveUser(data.user)

  return data
}

export async function register(userData) {
  return apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

// Log out the current user.
export async function logout() {
  try {
    await apiRequest('/logout', {
      method: 'POST',
    })
  } finally {
    // Always clear local authentication data.
    removeToken()
  }
}