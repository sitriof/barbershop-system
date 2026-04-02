import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import avatarBarbero from '../assets/avatar_barber.jpg';

const Barbero = () => {
  const navigate = useNavigate();
  const { getUsuario, cerrarSesion } = useAuth();
  const usuario = getUsuario();

  useEffect(() => {
    if (!usuario) {
      navigate('/');
    }
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />

      <Container className="flex-grow-1 d-flex flex-column align-items-center justify-content-center py-5">
        <h3 className="text-primary mb-4">Bienvenido, {usuario?.nombre || 'Barbero'}</h3>

        <Card className="shadow-sm p-4 w-100" style={{ maxWidth: '500px' }}>
          <div className="text-center mb-4">
            <img
              src={avatarBarbero}
              alt="Avatar del Barbero"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                objectFit: 'cover',
                display: 'block',
                margin: '0 auto 10px',
              }}
            />
            <h5>Tu Perfil</h5>
          </div>
          <Row className="g-3">
            <Col xs={12}>
                <Button variant="primary" className="w-100" onClick={() => navigate('/configurar-perfil')}>
                Configurar Perfil
                </Button>
            </Col>
            <Col xs={12}>
                <Button variant="outline-primary" className="w-100" onClick={() => navigate('/gestionar-solicitudes')}>
                Gestionar Solicitudes de Registro
                </Button>
            </Col>
            <Col xs={12}>
              <Button variant="outline-primary" className="w-100" onClick={() => navigate('/gestionar-agenda')}>
                Gestionar Agenda de Turnos
              </Button>
            </Col>
            <Col xs={12}>
              <Button variant="outline-primary" className="w-100" onClick={() => navigate('/gestionar-horario')}>
                Gestionar Horarios de Atencion
              </Button>
            </Col>
            <Col xs={12}>
              <Button variant="secondary" className="w-100" onClick={cerrarSesion}>Cerrar Sesión</Button>
            </Col>
          </Row>
        </Card>
      </Container>
    </div>
  );
};

export default Barbero;
