import { request } from './http'

export function getCategorias() {
  return request('/categorias')
}
