import { useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import CartTable from '../components/CartTable'
import CheckoutForm from '../components/CheckoutForm'
import { useCart } from '../context/CartContext'
import { createBoleta } from '../api/boletas'

export default function Checkout() {
  const { items, total, removeFromCart, setQty, clearCart } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <Alert variant="info">
        No hay productos para pagar. <Link to="/productos">Ir al catálogo</Link>
      </Alert>
    )
  }

  const handlePay = async (customer) => {
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        customer: {
          nombre: customer.nombre,
          email: customer.email,
          calle: customer.calle,
          comuna: customer.comuna,
          indicaciones: customer.indicaciones || '',
        },
        items: items.map((item) => ({
          productId: item.id,
          qty: item.qty,
        })),
        resultadoPago: customer.resultadoPago || 'ok',
      }

      const order = await createBoleta(payload)
      if (order.status === 'pagada') {
        clearCart()
        navigate(`/pago-exitoso/${order.id}`, { state: { order } })
      } else {
        navigate(`/pago-error/${order.id}`, { state: { order } })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1 className="h3">Checkout</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      {submitting && <div className="text-center my-3"><Spinner animation="border" /></div>}
      <CartTable items={items} onRemove={removeFromCart} onQty={setQty} />
      <h2 className="h5">Datos de entrega</h2>
      <CheckoutForm total={total} onPay={handlePay} />
    </>
  )
}
