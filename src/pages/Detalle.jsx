import { useEffect, useState } from 'react'
import { Row, Col, Button, Form, Alert, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductoById } from '../api/productos'
import { formatCLP } from '../utils/format'

export default function Detalle() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    setLoading(true)
    setError('')
    getProductoById(id)
      .then((data) => {
        setProduct(data)
        setQty(1)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center my-4"><Spinner animation="border" /></div>

  if (error || !product) {
    return (
      <Alert variant="danger">
        {error || 'Producto no encontrado.'} <Link to="/productos">Volver al catálogo</Link>
      </Alert>
    )
  }

  const finalPrice = product.offerPrice ?? product.price

  const handleQtyChange = (e) => {
    const val = Math.floor(Number(e.target.value)) || 1
    const maxStock = Math.max(1, product.stock)
    setQty(Math.min(maxStock, Math.max(1, val)))
  }

  const handleAdd = () => {
    if (product.stock <= 0) return
    const safeQty = Math.min(product.stock, Math.max(1, qty))
    addToCart(product, safeQty)
    setAdded(true)
  }

  return (
    <Row>
      <Col md={5}>
        <img src={product.image} alt={product.name} className="img-fluid mb-3" />
      </Col>
      <Col md={7}>
        <h1 className="h3">{product.name}</h1>
        <p className="text-muted">{product.category}</p>
        <p>{product.description}</p>
        <p className="h4">{formatCLP(finalPrice)}</p>
        <p>Stock disponible: {product.stock}</p>
        <Form.Control
          type="number"
          min="1"
          max={product.stock}
          value={qty}
          disabled={product.stock <= 0}
          onChange={handleQtyChange}
          aria-label="Cantidad"
          style={{ width: 100 }}
          className="mb-2"
        />
        <Button variant="dark" disabled={product.stock <= 0 || qty > product.stock} onClick={handleAdd}>
          Añadir al carrito
        </Button>
        {added && (
          <Alert variant="success" className="mt-3">
            Producto añadido al carrito. <Link to="/carrito">Ver carrito</Link>
          </Alert>
        )}
      </Col>
    </Row>
  )
}
