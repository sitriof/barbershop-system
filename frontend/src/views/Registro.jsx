import React, { useState } from 'react';
import { Form, Button, Alert, Container, Row, Col } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';

const Registro = () => {
  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    telefono: '',
    password: '',
    confirmarPassword: '',
    rol: 'cliente',
  });

  const [mensaje, setMensaje] = useState('');
  const [tipoAlerta, setTipoAlerta] = useState('danger');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:3000/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error desconocido');

      setTipoAlerta('success');
      setMensaje(data.mensaje || 'Registro exitoso');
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
          <Col xs={11} sm={8} md={6} lg={5} xl={4} className="d-flex justify-content-center">
            <div className="border rounded p-4 shadow-sm bg-white w-100">
              <h4 className="text-center text-primary mb-4">Solicitud de Registro</h4>

              {mensaje && <Alert variant={tipoAlerta}>{mensaje}</Alert>}

              <Form onSubmit={handleRegistro}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombres y Apellidos</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Correo Electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formulario.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Teléfono</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefono"
                    value={formulario.telefono}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formulario.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Confirmar Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmarPassword"
                    value={formulario.confirmarPassword}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid mt-3">
                  <Button type="submit" variant="primary">
                    Enviar Solicitud
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-3">
                <Button
                  variant="link"
                  className="text-decoration-none text-primary p-0"
                  onClick={() => navigate('/')}
                >
                  ¿Ya tienes cuenta? Inicia sesión
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Registro;
