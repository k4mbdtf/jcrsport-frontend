import { useEffect, useState } from 'react'
import { Row, Col, Button, Spinner, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { getProductos } from '../api/productos'

export default function Inicio() {
  const [destacados, setDestacados] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    getProductos()
      .then((data) => setDestacados(data.slice(0, 3)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <div className="text-center mb-4">
        <h1>Bienvenido a JCRSport</h1>
        <p>Todo lo que necesitas para entrenar: ropa, calzado y accesorios deportivos.</p>
        <img src="img/tienda.png" alt="Tienda JCRSport" className="hero-img mb-3" />
        <div>
          <Button as={Link} to="/productos" variant="dark">Ver catálogo</Button>
        </div>
      </div>
      <h2 className="h4">Productos destacados</h2>
      {loading && <div className="text-center my-4"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        <Row xs={1} sm={2} md={3} className="g-3">
          {destacados.map((p) => (
            <Col key={p.id}>
              <ProductCard product={p} onAdd={addToCart} />
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}
