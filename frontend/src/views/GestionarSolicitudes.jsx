import React, { useEffect, useState } from 'react';
import { Container, Row, Col, ListGroup, Card, Button, Alert, Spinner } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const GestionarSolicitudes = () => {
  const { getUsuario } = useAuth();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(null);
  const [pendientes, setPendientes] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [tipoAlerta, setTipoAlerta] = useState('info');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const usr = getUsuario();
    if (!usr || usr.rol !== 'barbero') {
      navigate('/');
    } else {
      setUsuario(usr);
      cargarSolicitudes();
    }
  }, []);

  const cargarSolicitudes = async () => {
    setCargando(true);
    try {
      const res = await fetch('http://localhost:3000/api/auth/pendientes');
      const data = await res.json();
      setPendientes(data);
    } catch (err) {
      setMensaje('Error al obtener las solicitudes');
      setTipoAlerta('danger');
    } finally {
      setCargando(false);
    }
  };

  const gestionar = async (id, accion) => {
    try {
      const res = await fetch(`http://localhost:3000/api/auth/${accion}/${id}`, {
        method: 'PATCH',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error en la solicitud');

      setMensaje(`Usuario ${accion === 'aprobar' ? 'aprobado' : 'rechazado'} correctamente`);
      setTipoAlerta('success');
      setSeleccionado(null);
      cargarSolicitudes();
    } catch (err) {
      setMensaje(err.message);
      setTipoAlerta('danger');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <NavbarBarberShop />
      <Container className="flex-grow-1 py-4">
        <h4 className="text-center text-primary mb-4">Gestionar Solicitudes de Registro</h4>

        {mensaje && <Alert variant={tipoAlerta}>{mensaje}</Alert>}

        <Row>
          <Col md={5}>
            <Card className="p-3 shadow-sm">
              <h6 className="mb-3">Solicitudes Pendientes</h6>
              {cargando ? (
                <div className="text-center"><Spinner animation="border" variant="primary" /></div>
              ) : pendientes.length === 0 ? (
                <Alert variant="info">No hay solicitudes pendientes.</Alert>
              ) : (
                <ListGroup>
                  {pendientes.map(user => (
                    <ListGroup.Item
                      key={user._id}
                      action
                      active={seleccionado?._id === user._id}
                      onClick={() => setSeleccionado(user)}
                    >
                      {user.nombre}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card>
          </Col>

          <Col md={7}>
            <Card className="p-3 shadow-sm">
              <h6 className="mb-3">Información del Solicitante</h6>
              {seleccionado ? (
                <>
                  <p><strong>Nombre:</strong> {seleccionado.nombre}</p>
                  <p><strong>Email:</strong> {seleccionado.email}</p>
                  <p><strong>Teléfono:</strong> {seleccionado.telefono}</p>
                  <p><strong>Rol:</strong> {seleccionado.rol}</p>

                  <div className="d-flex gap-2 flex-wrap">
                    <Button variant="success" onClick={() => gestionar(seleccionado._id, 'aprobar')}>
                      Aprobar
                    </Button>
                    <Button variant="danger" onClick={() => gestionar(seleccionado._id, 'rechazar')}>
                      Rechazar
                    </Button>
                    <Button variant="secondary" onClick={() => setSeleccionado(null)}>
                      Limpiar
                    </Button>
                  </div>
                </>
              ) : (
                <Alert variant="secondary">Selecciona un usuario para ver detalles</Alert>
              )}
            </Card>
          </Col>
        </Row>

        <div className="text-center mt-4">
          <Button variant="dark" onClick={() => navigate('/barbero')}>Volver al Menú Principal</Button>
        </div>
      </Container>
    </div>
  );
};

export default GestionarSolicitudes;
