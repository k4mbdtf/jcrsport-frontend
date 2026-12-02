import { useState } from 'react'
import { Form, Button, Alert, Card } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateRegister } from '../utils/validators'

export default function Registro() {
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validateRegister(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setApiError('')
    try {
      await register(values.name, values.email, values.password)
      navigate('/')
    } catch (err) {
      setApiError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 440 }}>
      <Card.Body>
        <h1 className="h4 mb-3">Crear cuenta</h1>
        {apiError && <Alert variant="danger">{apiError}</Alert>}
        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-2" controlId="reg-name">
            <Form.Label>Nombre completo</Form.Label>
            <Form.Control
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              isInvalid={Boolean(errors.name)}
            />
            {errors.name && <div className="text-danger small">{errors.name}</div>}
          </Form.Group>
          <Form.Group className="mb-2" controlId="reg-email">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              isInvalid={Boolean(errors.email)}
            />
            {errors.email && <div className="text-danger small">{errors.email}</div>}
          </Form.Group>
          <Form.Group className="mb-3" controlId="reg-password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              isInvalid={Boolean(errors.password)}
            />
            {errors.password && <div className="text-danger small">{errors.password}</div>}
          </Form.Group>
          <Button type="submit" variant="dark" className="w-100" disabled={submitting}>
            {submitting ? 'Registrando...' : 'Registrarse'}
          </Button>
        </Form>
        <div className="mt-3 text-center small">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </div>
      </Card.Body>
    </Card>
  )
}
