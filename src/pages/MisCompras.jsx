import { useEffect, useState } from 'react'
import { Table, Badge, Alert, Spinner } from 'react-bootstrap'
import { getMisCompras } from '../api/boletas'
import { formatCLP } from '../utils/format'

export default function MisCompras() {
  const [compras, setCompras] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMisCompras()
      .then(setCompras)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1 className="h3 mb-3">Mis compras</h1>
      {loading && <div className="text-center my-4"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        compras.length === 0 ? (
          <Alert variant="info">Aún no has realizado compras.</Alert>
        ) : (
          <Table striped bordered hover responsive className="bg-white">
            <thead>
              <tr>
                <th>#</th>
                <th>Fecha</th>
                <th>Productos</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {compras.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.date ? new Date(c.date).toLocaleString('es-CL') : '-'}</td>
                  <td>
                    {(c.items || []).map((item, idx) => (
                      <div key={idx} className="small">
                        {item.name} x{item.qty}
                      </div>
                    ))}
                  </td>
                  <td>{formatCLP(c.total)}</td>
                  <td>
                    <Badge bg={c.status === 'pagada' ? 'success' : 'danger'}>
                      {c.status}
                    </Badge>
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
