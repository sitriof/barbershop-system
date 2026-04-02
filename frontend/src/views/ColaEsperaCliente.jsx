import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, ListGroup, Alert, Button, Spinner } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ColaEsperaCliente = () => {
  const { getUsuario } = useAuth();
  const usuario = getUsuario();
  const navigate = useNavigate();

  const [cola, setCola] = useState([]);
  const [miTurno, setMiTurno] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!usuario) return navigate('/');

    const cargarCola = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/cola-espera');
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error al obtener la cola de espera');

        setCola(data);
        const miTurnoActual = data.find(t => t.cliente_id && t.cliente_id._id === usuario.id);
        setMiTurno(miTurnoActual || null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarCola();
  }, [usuario, navigate]);

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />
      <Container className="flex-grow-1 py-5">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="p-4 shadow-sm">
              <h4 className="text-center text-primary mb-4">Estado de la Cola de Espera</h4>

              {cargando && (
                <div className="text-center">
                  <Spinner animation="border" variant="primary" />
                </div>
              )}

              {error && <Alert variant="danger">{error}</Alert>}

              {!cargando && cola.length === 0 && (
                <Alert variant="info">No hay clientes en espera.</Alert>
              )}

              {cola.length > 0 && (
                <>
                  <ListGroup>
                    {cola.map((turno, index) => (
                      <ListGroup.Item
                        key={turno._id}
                        className={`d-flex justify-content-between ${turno.cliente_id?._id === usuario.id ? 'bg-light fw-bold' : ''}`}
                      >
                        <span>{turno.cliente_id?.nombre || 'Cliente desconocido'}</span>
                        <span>Posición: {index + 1}</span>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>

                  {miTurno && (
                    <Alert variant="success" className="mt-4 text-center">
                      Tu posición actual es:{' '}
                      <strong>
                        {cola.findIndex(t => t.cliente_id?._id === usuario.id) + 1}
                      </strong>
                      <br />
                      Estado: <strong>{miTurno.estado}</strong>
                    </Alert>
                  )}
                </>
              )}

              <div className="text-center mt-3">
                <Button variant="secondary" onClick={() => navigate(-1)}>
                  Volver
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ColaEsperaCliente;
