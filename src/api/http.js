const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

export async function request(path, options = {}) {
  const token = localStorage.getItem('jcr_token')
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  })

  if (response.status === 401) {
    localStorage.removeItem('jcr_token')
    localStorage.removeItem('jcr_user')
    window.dispatchEvent(new Event('jcr:unauthorized'))
  }

  if (response.status === 204) {
    return null
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const message = data?.message || `Error ${response.status} al comunicarse con el servidor`
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  return data
}
