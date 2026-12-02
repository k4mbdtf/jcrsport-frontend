import { useEffect, useState } from 'react'
import { Table, Badge, Button, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getBoletas } from '../api/boletas'
import { formatCLP } from '../utils/format'

export default function Ordenes() {
  const [ordenes, setOrdenes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getBoletas()
      .then(setOrdenes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1 className="h3 mb-3">Listado de órdenes</h1>
      {loading && <div className="text-center my-4"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        ordenes.length === 0 ? (
          <Alert variant="info">No hay órdenes registradas.</Alert>
        ) : (
          <Table striped bordered hover responsive className="bg-white">
            <thead>
              <tr>
                <th>#</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ordenes.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.date ? new Date(o.date).toLocaleString('es-CL') : '-'}</td>
                  <td>{o.customer?.nombre || '-'}</td>
                  <td>{formatCLP(o.total)}</td>
                  <td>
                    <Badge bg={o.status === 'pagada' ? 'success' : 'danger'}>
                      {o.status}
                    </Badge>
                  </td>
                  <td>
                    <Button as={Link} to={`/ordenes/${o.id}`} size="sm" variant="dark">
                      Ver detalle
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )
      )}
    </>
  )
}
