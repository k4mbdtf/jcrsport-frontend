import { request } from './http'

export function getProductos() {
  return request('/productos')
}

export function getProductoById(id) {
  return request(`/productos/${id}`)
}

export function createProducto(values) {
  return request('/productos', {
    method: 'POST',
    body: JSON.stringify(normalizarPayload(values)),
  })
}

export function updateProducto(id, values) {
  return request(`/productos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(normalizarPayload(values)),
  })
}

export function deleteProducto(id) {
  return request(`/productos/${id}`, {
    method: 'DELETE',
  })
}

function normalizarPayload(values) {
  return {
    name: values.name.trim(),
    category: values.category.trim(),
    price: Number(values.price),
    offerPrice: values.offerPrice === '' || values.offerPrice == null ? null : Number(values.offerPrice),
    stock: Number(values.stock),
    image: values.image?.trim() || 'img/tienda.png',
    description: values.description?.trim() || '',
  }
}
