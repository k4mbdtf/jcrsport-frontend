import { useEffect, useState } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import ProductForm from '../components/ProductForm'
import ProductTable from '../components/ProductTable'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../api/productos'

export default function Admin() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = () => {
    setLoading(true)
    setError('')
    getProductos()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refresh()
  }, [])

  const handleSave = async (values) => {
    try {
      setError('')
      if (editing) await updateProducto(editing.id, values)
      else await createProducto(values)
      setEditing(null)
      refresh()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return
    try {
      setError('')
      await deleteProducto(id)
      refresh()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h1 className="h3">Panel de administración - Productos</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <ProductForm initial={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      {loading ? (
        <div className="text-center my-4"><Spinner animation="border" /></div>
      ) : (
        <ProductTable products={products} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </>
  )
}
