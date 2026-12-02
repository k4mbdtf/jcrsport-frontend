import { useState } from 'react'
import { Form, Button, Alert, Card } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLogin } from '../utils/validators'

export default function Login() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validateLogin(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setApiError('')
    try {
      const loggedUser = await login(values.email, values.password)
      if (loggedUser.role === 'VENDEDOR') navigate('/productos')
      else if (loggedUser.role === 'ADMIN') navigate('/admin')
      else navigate('/')
    } catch (err) {
      setApiError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="mx-auto" style={{ maxWidth: 440 }}>
      <Card.Body>
        <h1 className="h4 mb-3">Iniciar sesión</h1>
        {apiError && <Alert variant="danger">{apiError}</Alert>}
        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-2" controlId="login-email">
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
          <Form.Group className="mb-3" controlId="login-password">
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
            {submitting ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </Form>
        <div className="mt-3 text-center small">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </div>
      </Card.Body>
    </Card>
  )
}
