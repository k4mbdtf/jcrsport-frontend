import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import AppNavbar from './components/AppNavbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Inicio from './pages/Inicio'
import Productos from './pages/Productos'
import Detalle from './pages/Detalle'
import Ofertas from './pages/Ofertas'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'
import Carrito from './pages/Carrito'
import Checkout from './pages/Checkout'
import PagoExitoso from './pages/PagoExitoso'
import PagoError from './pages/PagoError'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Ordenes from './pages/Ordenes'
import OrdenDetalle from './pages/OrdenDetalle'
import MisCompras from './pages/MisCompras'

function StoreOnlyRoute({ children }) {
  const { user } = useAuth()
  if (user?.role === 'VENDEDOR') {
    return <Navigate to="/productos" replace />
  }
  return children
}

function DefaultFallback() {
  const { user } = useAuth()
  if (user?.role === 'VENDEDOR') {
    return <Navigate to="/productos" replace />
  }
  return <Inicio />
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <HashRouter>
          <AppNavbar />
          <Container className="py-4">
            <Routes>
              <Route path="/" element={<StoreOnlyRoute><Inicio /></StoreOnlyRoute>} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/producto/:id" element={<Detalle />} />
              <Route path="/ofertas" element={<StoreOnlyRoute><Ofertas /></StoreOnlyRoute>} />
              <Route path="/nosotros" element={<StoreOnlyRoute><Nosotros /></StoreOnlyRoute>} />
              <Route path="/contacto" element={<StoreOnlyRoute><Contacto /></StoreOnlyRoute>} />

              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />

              <Route path="/carrito" element={<ProtectedRoute roles={['CLIENTE', 'ADMIN']}><Carrito /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute roles={['CLIENTE', 'ADMIN']}><Checkout /></ProtectedRoute>} />
              <Route path="/pago-exitoso/:id" element={<ProtectedRoute roles={['CLIENTE', 'ADMIN']}><PagoExitoso /></ProtectedRoute>} />
              <Route path="/pago-error/:id" element={<ProtectedRoute roles={['CLIENTE', 'ADMIN']}><PagoError /></ProtectedRoute>} />

              <Route path="/mis-compras" element={<ProtectedRoute roles={['CLIENTE']}><MisCompras /></ProtectedRoute>} />
              <Route path="/ordenes" element={<ProtectedRoute roles={['ADMIN', 'VENDEDOR']}><Ordenes /></ProtectedRoute>} />
              <Route path="/ordenes/:id" element={<ProtectedRoute roles={['ADMIN', 'VENDEDOR']}><OrdenDetalle /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><Admin /></ProtectedRoute>} />

              <Route path="*" element={<DefaultFallback />} />
            </Routes>
          </Container>
          <Footer />
        </HashRouter>
      </CartProvider>
    </AuthProvider>
  )
}
