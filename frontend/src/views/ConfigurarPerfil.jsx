import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ConfigurarPerfil = () => {
  const navigate = useNavigate();
  const { getUsuario, cerrarSesion } = useAuth();
  const usuario = getUsuario();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    password: '',
    confirmarPassword: ''
  });

  const [mensaje, setMensaje] = useState('');
  const [tipoAlerta, setTipoAlerta] = useState('danger');

  useEffect(() => {
    if (!usuario) {
      navigate('/');
    } else {
      setFormData({
        nombre: usuario.nombre || '',
        email: usuario.email || '',
        telefono: usuario.telefono || '',
        password: '',
        confirmarPassword: ''
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGuardar = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmarPassword) {
      setTipoAlerta('danger');
      setMensaje('Las contraseñas no coinciden');
      return;
    }

    const payload = {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
    };

    if (formData.password) {
      payload.password = formData.password;
    }

    try {
      const res = await fetch(`http://localhost:3000/api/usuarios/${usuario.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al actualizar');

      setTipoAlerta('success');
      setMensaje('Perfil actualizado correctamente');

      const actualizado = {
        ...usuario,
        nombre: payload.nombre,
        email: payload.email,
        telefono: payload.telefono,
      };
      localStorage.setItem('usuario', JSON.stringify(actualizado));
    } catch (err) {
      setTipoAlerta('danger');
      setMensaje(err.message);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />
      <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Row className="w-100 justify-content-center">
          <Col xs={12} md={6} lg={5}>
            <Card className="p-4 shadow-sm">
              <h4 className="text-center text-primary mb-4">Configurar Perfil</h4>

              {mensaje && <Alert variant={tipoAlerta}>{mensaje}</Alert>}

              <Form onSubmit={handleGuardar}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre Completo</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Correo Electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Teléfono</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <hr />
                <h6 className="text-secondary mb-3">Cambiar Contraseña (opcional)</h6>

                <Form.Group className="mb-3">
                  <Form.Label>Nueva Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="********"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Confirmar Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmarPassword"
                    value={formData.confirmarPassword}
                    onChange={handleChange}
                    placeholder="********"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="primary">
                    Guardar Cambios
                  </Button>
                </div>
                <div className="text-center mt-3">
                  <Button variant="link" className="p-0 text-secondary" onClick={() => navigate(-1)}>
                    Volver
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ConfigurarPerfil;
