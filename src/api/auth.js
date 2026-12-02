import { request } from './http'

export function loginRequest(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
}

export function registerRequest(data) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
