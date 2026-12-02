import { Navbar, Nav, Container, Badge, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function AppNavbar() {
  const { count } = useCart()
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const role = user?.role

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Navbar bg="dark" variant="dark" expand="md">
      <Container>
        <Navbar.Brand as={Link} to={role === 'VENDEDOR' ? '/productos' : '/'}>JCRSport</Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            {role === 'VENDEDOR' ? (
              <>
                <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
                <Nav.Link as={Link} to="/ordenes">Órdenes</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
                <Nav.Link as={Link} to="/ofertas">Ofertas</Nav.Link>
                <Nav.Link as={Link} to="/nosotros">Nosotros</Nav.Link>
                <Nav.Link as={Link} to="/contacto">Contacto</Nav.Link>
              </>
            )}
          </Nav>
          <Nav className="align-items-md-center">
            {role === 'ADMIN' && (
              <>
                <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                <Nav.Link as={Link} to="/ordenes">Órdenes</Nav.Link>
              </>
            )}
            {role === 'CLIENTE' && (
              <Nav.Link as={Link} to="/mis-compras">Mis compras</Nav.Link>
            )}
            {role !== 'VENDEDOR' && (
              <Nav.Link as={Link} to="/carrito">
                Carrito <Badge bg="secondary" data-testid="cart-count">{count}</Badge>
              </Nav.Link>
            )}
            {!isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/registro">Registro</Nav.Link>
              </>
            ) : (
              <>
                <Navbar.Text className="mx-2 small text-light">
                  {user.name} ({role})
                </Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Cerrar sesión
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
