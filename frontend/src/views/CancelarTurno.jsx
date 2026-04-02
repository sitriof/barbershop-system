import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const CancelarTurno = () => {
  const { getUsuario } = useAuth();
  const usuario = getUsuario();
  const navigate = useNavigate();

  const [turno, setTurno] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [tipoAlerta, setTipoAlerta] = useState('info');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!usuario) return navigate('/');

    const obtenerTurno = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/turnos/proximo/${usuario.id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'No se pudo obtener el turno');
        setTurno(data);
      } catch (err) {
        setMensaje(err.message);
        setTipoAlerta('danger');
      } finally {
        setCargando(false);
      }
    };

    obtenerTurno();
  }, []);

  const cancelarTurno = async () => {
    if (!turno) return;

    try {
      const res = await fetch(`http://localhost:3000/api/turnos/${turno._id}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'No se pudo cancelar el turno');

      setMensaje('El turno ha sido cancelado con éxito.');
      setTipoAlerta('success');
      setTurno(null);
    } catch (err) {
      setMensaje(err.message);
      setTipoAlerta('danger');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />
      <Container className="flex-grow-1 py-5">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="p-4 shadow-sm">
              <h4 className="text-center text-primary mb-4">Cancelar Turno</h4>

              {cargando && (
                <div className="text-center">
                  <Spinner animation="border" variant="primary" />
                </div>
              )}

              {mensaje && <Alert variant={tipoAlerta}>{mensaje}</Alert>}

              {!cargando && turno && (
                <>
                  <p><strong>Servicio:</strong> {turno.servicio_id?.nombre}</p>
                  <p><strong>Fecha:</strong> {turno.fecha}</p>
                  <p><strong>Hora:</strong> {turno.hora}</p>
                  <Button variant="danger" onClick={cancelarTurno} className="w-100 mt-3">
                    Cancelar Turno
                  </Button>
                </>
              )}

              {!cargando && !turno && !mensaje && (
                <Alert variant="info">No tienes ningún turno pendiente.</Alert>
              )}

              <div className="text-center mt-4">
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

export default CancelarTurno;
