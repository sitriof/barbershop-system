//src/views/ConsultarHorarios.jsx

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, ListGroup, Button, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NavbarBarberShop from '../components/NavbarBarberShop';
import api from '../utils/api';
import useAuth from '../hooks/useAuth';

export default function ConsultarHorarios() {
  const { getUsuario } = useAuth();
  const navigate = useNavigate();
  const [dias, setDias] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!getUsuario()) return navigate('/');

    api.get('/horarios')
       .then(r => setDias(r.data.dias))          // array [{dia,slots}]
       .catch(() => setError('Error al cargar horarios'));
  }, []);

  if (error) return <Alerta msg={error} />;
  if (!dias)  return <Cargando />;

  const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  return (
    <Contenedor titulo="Horarios Disponibles">
      <ListGroup>
        {dias.map(({ dia, slots }) => {
          const horas = slots.filter(s => s.disponible).map(s => s.hora);
          if (!horas.length) return null;
          return (
            <ListGroup.Item key={dia}>
              <strong>{mayus(dia)}:</strong> {horas.join(', ')}
            </ListGroup.Item>
          );
        })}
      </ListGroup>

      <Botonera
        onVolver={() => navigate(-1)}
        onSolicitar={() => navigate('/solicitar-turno')}
      />
    </Contenedor>
  );
}

/* ---------- pequeños componentes utilitarios ---------- */
const Cargando = () => (
  <div className="vh-100 d-flex align-items-center justify-content-center">
    <Spinner animation="border" />
  </div>
);

const Alerta = ({ msg }) => (
  <div className="vh-100 d-flex align-items-center justify-content-center">
    <Alert variant="danger">{msg}</Alert>
  </div>
);

const Contenedor = ({ titulo, children }) => (
  <div className="d-flex flex-column min-vh-100">
    <NavbarBarberShop />
    <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
      <Row className="w-100 justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow-sm p-4">
            <h4 className="text-center text-primary mb-4">{titulo}</h4>
            {children}
          </Card>
        </Col>
      </Row>
    </Container>
  </div>
);

const Botonera = ({ onVolver, onSolicitar }) => (
  <div className="d-flex justify-content-between mt-4">
    <Button variant="outline-primary" onClick={onVolver}>Regresar</Button>
    <Button variant="primary" onClick={onSolicitar}>Solicitar Turno</Button>
  </div>
);
