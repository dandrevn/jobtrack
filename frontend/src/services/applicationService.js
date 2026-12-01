import apiRequest from './api'

// Retrieve all job applications belonging to the authenticated user.
export async function getApplications() {
  return apiRequest('/applications')
}

// Retrieve one job application by its ID.
export async function getApplication(id) {
  return apiRequest(`/applications/${id}`)
}

// Create a new job application.
export async function createApplication(applicationData) {
  return apiRequest('/applications', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  })
}

// Update an existing job application.
export async function updateApplication(id, applicationData) {
  return apiRequest(`/applications/${id}`, {
    method: 'PUT',
    body: JSON.stringify(applicationData),
  })
}

// Delete an existing job application.
export async function deleteApplication(id) {
  return apiRequest(`/applications/${id}`, {
    method: 'DELETE',
  })
}

// Retrieve the status history of a job application.
export async function getApplicationHistory(id) {
  return apiRequest(`/applications/${id}/history`)
}

// Retrieve all interviews for a specific job application.
export async function getInterviews(applicationId) {
  return apiRequest(`/applications/${applicationId}/interviews`)
}

// Schedule a new interview for a job application.
export async function createInterview(applicationId, interviewData) {
  return apiRequest(`/applications/${applicationId}/interviews`, {
    method: 'POST',
    body: JSON.stringify(interviewData),
  })
}

// Retrieve one interview by its ID.
export async function getInterview(id) {
  return apiRequest(`/interviews/${id}`)
}

// Update an existing interview.
export async function updateInterview(id, interviewData) {
  return apiRequest(`/interviews/${id}`, {
    method: 'PUT',
    body: JSON.stringify(interviewData),
  })
}

// Delete an existing interview.
export async function deleteInterview(id) {
  return apiRequest(`/interviews/${id}`, {
    method: 'DELETE',
  })
}