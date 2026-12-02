import { useEffect, useState } from 'react'
import { Alert, Button, Spinner } from 'react-bootstrap'
import { Link, useLocation, useParams } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary'
import { getBoletaById, getMisCompras } from '../api/boletas'

export default function PagoExitoso() {
  const { id } = useParams()
  const location = useLocation()
  const [order, setOrder] = useState(location.state?.order || null)
  const [loading, setLoading] = useState(!location.state?.order)
  const [error, setError] = useState('')

  useEffect(() => {
    if (order) return
    const user = JSON.parse(localStorage.getItem('jcr_user') || 'null')
    const loader = user?.role === 'CLIENTE'
      ? getMisCompras().then((list) => list.find((b) => String(b.id) === String(id)) || null)
      : getBoletaById(id)

    loader
      .then((found) => {
        if (!found) setError('No se encontró la orden.')
        else setOrder(found)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id, order])

  if (loading) return <div className="text-center my-4"><Spinner animation="border" /></div>
  if (error || !order) return <Alert variant="danger">{error || 'No se encontró la orden.'}</Alert>

  return (
    <>
      <h1 className="h3 text-success">Se ha realizado la compra. Nro #{order.id}</h1>
      <OrderSummary order={order} />
      <Button variant="outline-secondary" className="me-2" onClick={() => window.print()}>
        Imprimir boleta
      </Button>
      <Button as={Link} to="/" variant="dark">Volver al inicio</Button>
    </>
  )
}
