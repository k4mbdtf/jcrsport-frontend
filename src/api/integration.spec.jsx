import React from 'react'
import { createRoot } from 'react-dom/client'
import { act } from 'react'
import { HashRouter } from 'react-router-dom'
import { request } from './http'
import { getProductos } from './productos'
import { createBoleta, getMisCompras } from './boletas'
import { AuthProvider, useAuth } from '../context/AuthContext'
import { CartProvider, useCart } from '../context/CartContext'
import AppNavbar from '../components/AppNavbar'
import Checkout from '../pages/Checkout'

function jsonResponse(body, status = 200) {
  return Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  })
}

describe('Integración API REST, Autenticación y Roles (Evaluación 3)', () => {
  let container

  beforeEach(() => {
    localStorage.clear()
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  afterEach(() => {
    document.body.removeChild(container)
    localStorage.clear()
  })

  it('adjunta Authorization Bearer cuando existe jcr_token y parsea JSON', async () => {
    localStorage.setItem('jcr_token', 'token-jwt-prueba')
    spyOn(window, 'fetch').and.callFake((url, opts) => {
      expect(url).toContain('/productos')
      expect(opts.headers.Authorization).toBe('Bearer token-jwt-prueba')
      return jsonResponse([{ id: 1, name: 'Polera', price: 15000 }])
    })

    const data = await getProductos()
    expect(data.length).toBe(1)
    expect(data[0].name).toBe('Polera')
  })

  it('limpia sesión en localStorage y lanza error cuando el backend responde 401', async () => {
    localStorage.setItem('jcr_token', 'token-expirado')
    localStorage.setItem('jcr_user', JSON.stringify({ id: 1, role: 'CLIENTE' }))
    spyOn(window, 'fetch').and.returnValue(
      jsonResponse({ status: 401, message: 'Token expirado' }, 401)
    )

    let caught = null
    try {
      await getMisCompras()
    } catch (err) {
      caught = err
    }

    expect(caught).not.toBeNull()
    expect(caught.message).toBe('Token expirado')
    expect(localStorage.getItem('jcr_token')).toBeNull()
    expect(localStorage.getItem('jcr_user')).toBeNull()
  })

  it('AuthContext guarda token y usuario en login y los limpia en logout', async () => {
    spyOn(window, 'fetch').and.returnValue(
      jsonResponse({
        token: 'jwt-admin-123',
        user: { id: 1, name: 'Admin', email: 'admin@jcrsport.cl', role: 'ADMIN' },
      })
    )

    let authApi
    function Probe() {
      authApi = useAuth()
      return <span>{authApi.user ? authApi.user.role : 'anonimo'}</span>
    }

    const root = createRoot(container)
    await act(async () => {
      root.render(
        <AuthProvider>
          <Probe />
        </AuthProvider>
      )
    })

    expect(container.textContent).toBe('anonimo')

    await act(async () => {
      await authApi.login('admin@jcrsport.cl', 'Admin123')
    })

    expect(container.textContent).toBe('ADMIN')
    expect(localStorage.getItem('jcr_token')).toBe('jwt-admin-123')

    await act(async () => {
      authApi.logout()
    })

    expect(container.textContent).toBe('anonimo')
    expect(localStorage.getItem('jcr_token')).toBeNull()
    root.unmount()
  })

  it('AppNavbar muestra solo Productos y Órdenes al rol VENDEDOR', async () => {
    localStorage.setItem('jcr_token', 'jwt-vendedor')
    localStorage.setItem(
      'jcr_user',
      JSON.stringify({ id: 2, name: 'Vendedor', email: 'vendedor@jcrsport.cl', role: 'VENDEDOR' })
    )

    const root = createRoot(container)
    await act(async () => {
      root.render(
        <AuthProvider>
          <CartProvider>
            <HashRouter>
              <AppNavbar />
            </HashRouter>
          </CartProvider>
        </AuthProvider>
      )
    })

    const text = container.textContent
    expect(text).toContain('Productos')
    expect(text).toContain('Órdenes')
    expect(text).not.toContain('Ofertas')
    expect(text).not.toContain('Carrito')
    expect(text).not.toContain('Admin')
    root.unmount()
  })

  it('Checkout envía POST /boletas sin precios y muestra error 409 si falta stock', async () => {
    localStorage.setItem('jcr_token', 'jwt-cliente')
    localStorage.setItem(
      'jcr_user',
      JSON.stringify({ id: 3, name: 'Cliente', email: 'cliente@jcrsport.cl', role: 'CLIENTE' })
    )

    spyOn(window, 'fetch').and.callFake((url, opts) => {
      const body = JSON.parse(opts.body)
      expect(body.items).toEqual([{ productId: 10, qty: 2 }])
      expect(body.items[0].price).toBeUndefined()
      return jsonResponse({ status: 409, message: 'Stock insuficiente para el producto' }, 409)
    })

    function SeedCart() {
      const { addToCart } = useCart()
      React.useEffect(() => {
        addToCart({ id: 10, name: 'Zapatillas', price: 45000, stock: 5, image: 'img/tienda.png' }, 2)
      }, [])
      return null
    }

    const root = createRoot(container)
    await act(async () => {
      root.render(
        <AuthProvider>
          <CartProvider>
            <HashRouter>
              <SeedCart />
              <Checkout />
            </HashRouter>
          </CartProvider>
        </AuthProvider>
      )
    })

    const inputs = container.querySelectorAll('input')
    await act(async () => {
      const setVal = (el, val) => {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
        setter.call(el, val)
        el.dispatchEvent(new Event('input', { bubbles: true }))
        el.dispatchEvent(new Event('change', { bubbles: true }))
      }
      setVal(inputs[0], 'Roberto Marín')
      setVal(inputs[1], 'cliente@jcrsport.cl')
      setVal(inputs[2], 'Av. Vicuña Mackenna 123')
      setVal(inputs[3], 'Peñaflor')
    })

    const form = container.querySelector('form')
    await act(async () => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })

    expect(container.textContent).toContain('Stock insuficiente para el producto')
    root.unmount()
  })
})
