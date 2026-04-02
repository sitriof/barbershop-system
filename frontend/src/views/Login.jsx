//frontend/src/views/Login.jsx

import React, { useState } from 'react';
import { Form, Button, Alert, Container, Row, Col } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [tipoAlerta, setTipoAlerta] = useState('danger');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error desconocido');

      /* ─ Guardamos token + usuario para que Axios lo encuentre ─ */
      localStorage.setItem(
        'usuario',
        JSON.stringify({ ...data.usuario, token: data.token })
      );

      setTipoAlerta('success');
      setMensaje(`Bienvenido, ${data.usuario.nombre} (${data.usuario.rol})`);

      if (data.usuario.rol === 'cliente')  navigate('/cliente');
      if (data.usuario.rol === 'barbero')  navigate('/barbero');
    } catch (err) {
      setTipoAlerta('danger');
      setMensaje(err.message);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />

      <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Row className="justify-content-center w-100 mx-0">
          <Col xs={11} sm={8} md={6} lg={5} xl={4}>
            <div className="border rounded p-4 shadow-sm bg-white w-100">
              <h4 className="text-center text-primary mb-4">Iniciar Sesión</h4>

              {mensaje && <Alert variant={tipoAlerta}>{mensaje}</Alert>}

              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Label>Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="primary">
                    Iniciar Sesión
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-3">
                <Button
                  variant="link"
                  className="text-decoration-none text-primary p-0"
                  onClick={() => navigate('/registro')}
                >
                  ¿No tienes cuenta? Solicita Registro
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
