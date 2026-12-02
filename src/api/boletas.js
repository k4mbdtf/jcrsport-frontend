import { request } from './http'

export function createBoleta(payload) {
  return request('/boletas', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getBoletas() {
  return request('/boletas')
}

export function getBoletaById(id) {
  return request(`/boletas/${id}`)
}

export function getMisCompras() {
  return request('/boletas/mis-compras')
}
