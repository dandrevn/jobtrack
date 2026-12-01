const TOKEN_KEY = 'jobtrack_token'
const USER_KEY = 'jobtrack_user'

// Save the authentication token.
export function saveToken(token) {
  sessionStorage.setItem(TOKEN_KEY, token)
}

// Retrieve the authentication token.
export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY)
}

// Save the authenticated user's information.
export function saveUser(user) {
  sessionStorage.setItem(USER_KEY, JSON.stringify(user))
}

// Retrieve the authenticated user's information.
export function getUser() {
  const user = sessionStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

// Remove authentication data.
export function removeToken() {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
}