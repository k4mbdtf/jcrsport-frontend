import { useEffect, useState } from 'react'
import { Row, Col, Alert, Spinner } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'
import ProductFilters from '../components/ProductFilters'
import { useCart } from '../context/CartContext'
import { getProductos } from '../api/productos'
import { getCategorias } from '../api/categorias'

export default function Productos() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    Promise.all([getProductos(), getCategorias()])
      .then(([prods, cats]) => {
        setProducts(prods)
        const nombres = cats.length > 0
          ? cats.map((c) => c.nombre)
          : [...new Set(prods.map((p) => p.category))]
        setCategories(nombres)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const visibles = products.filter((p) => {
    const matchText = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = !category || p.category === category
    return matchText && matchCat
  })

  return (
    <>
      <h1 className="h3">Catálogo de productos</h1>
      <ProductFilters
        search={search}
        category={category}
        categories={categories}
        onSearch={setSearch}
        onCategory={setCategory}
      />
      {loading && <div className="text-center my-4"><Spinner animation="border" /></div>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && !error && (
        visibles.length === 0 ? (
          <Alert variant="warning">No se encontraron productos.</Alert>
        ) : (
          <Row xs={1} sm={2} md={3} lg={4} className="g-3">
            {visibles.map((p) => (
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
