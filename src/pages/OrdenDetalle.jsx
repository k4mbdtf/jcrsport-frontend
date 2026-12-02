import { useEffect, useState } from 'react'
import { Alert, Button, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary'
import { getBoletaById } from '../api/boletas'

export default function OrdenDetalle() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    getBoletaById(id)
      .then(setOrder)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center my-4"><Spinner animation="border" /></div>

  if (error || !order) {
    return (
      <Alert variant="danger">
        {error || 'No se encontró la orden.'} <Link to="/ordenes">Volver a órdenes</Link>
      </Alert>
    )
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Detalle de orden #{order.id}</h1>
        <Button as={Link} to="/ordenes" variant="outline-secondary" size="sm">
          Volver a órdenes
        </Button>
      </div>
      <OrderSummary order={order} />
    </>
  )
}
