import { useEffect, useState } from 'react'
import { Row, Col, Alert, Spinner } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { getProductos } from '../api/productos'

export default function Ofertas() {
  const [ofertas, setOfertas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    getProductos()
      .then((data) => setOfertas(data.filter((p) => p.offerPrice)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1 className="h3">Ofertas</h1>
      {loading && <div className="text-center my-4"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        ofertas.length === 0 ? (
          <Alert variant="info">Por ahora no hay productos en oferta.</Alert>
        ) : (
          <Row xs={1} sm={2} md={3} lg={4} className="g-3">
            {ofertas.map((p) => (
              <Col key={p.id}>
                <ProductCard product={p} onAdd={addToCart} />
              </Col>
            ))}
          </Row>
        )
      )}
    </>
  )
}
