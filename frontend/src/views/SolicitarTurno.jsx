//src/views/SolicitarTurno.jsx

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NavbarBarberShop from '../components/NavbarBarberShop';
import useAuth from '../hooks/useAuth';
import api from '../utils/api';

export default function SolicitarTurno() {
  const { getUsuario } = useAuth();
  const usuario = getUsuario();
  const navigate = useNavigate();

  const [dias, setDias] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [diaSel, setDiaSel] = useState('');
  const [horaSel, setHoraSel] = useState('');
  const [servicioId, setServId] = useState('');
  const [msg, setMsg] = useState('');
  const [type, setType] = useState('danger');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!usuario) return navigate('/');

    Promise.all([api.get('/horarios'), api.get('/servicios')])
      .then(([h, s]) => {
        setDias(h.data.dias);      // array
        setServicios(s.data);
        setCargando(false);
      })
      .catch(() => { setMsg('Error al cargar datos'); setCargando(false); });
  }, []);

  const horasDisponibles = () => {
    const d = dias.find(x => x.dia === diaSel);
    return d ? d.slots.filter(s=>s.disponible).map(s=>s.hora) : [];
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!diaSel || !horaSel || !servicioId) {
      setMsg('Completa todos los campos'); setType('danger'); return;
    }

    /* siguiente fecha del día elegido (0=Dom) */
    const diasIdx = { Dom:0, Lun:1, Mar:2, Mié:3, Jue:4, Vie:5, Sáb:6 };
    let fecha = new Date();
    const diff = (7 + diasIdx[diaSel] - fecha.getDay()) % 7;
    fecha.setDate(fecha.getDate() + diff);
    const fechaISO = fecha.toISOString().split('T')[0];

    try {
      await api.post('/turnos', {
        cliente_id: usuario.id,
        servicio_id: servicioId,
        fecha: fechaISO,
        hora: horaSel
      });
      setMsg('Turno solicitado'); setType('success');
    } catch {
      setMsg('Error al solicitar turno'); setType('danger');
    }
  };

  if (cargando) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100 w-100">
      <NavbarBarberShop />
      <Container className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Row className="w-100 justify-content-center">
          <Col xs={12} md={6} lg={5}>
            <Card className="shadow-sm p-4">
              <h4 className="text-center text-primary mb-4">Solicitar Turno</h4>

              {msg && <Alert variant={type}>{msg}</Alert>}

              <Form onSubmit={submit}>
                {/* Día */}
                <Form.Group className="mb-3">
                  <Form.Label>Día</Form.Label>
                  <Form.Select value={diaSel} onChange={e=>{setDiaSel(e.target.value); setHoraSel('');}} required>
                    <option value="">Seleccionar día</option>
                    {dias.filter(d=>d.slots.some(s=>s.disponible)).map(d=>(
                      <option key={d.dia} value={d.dia}>{d.dia}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                {/* Hora */}
                {diaSel && (
                  <Form.Group className="mb-3">
                    <Form.Label>Hora</Form.Label>
                    <Form.Select value={horaSel} onChange={e=>setHoraSel(e.target.value)} required>
                      <option value="">Seleccionar hora</option>
                      {horasDisponibles().map(h=>(
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                )}

                {/* Servicio */}
                <Form.Group className="mb-4">
                  <Form.Label>Servicio</Form.Label>
                  <Form.Select value={servicioId} onChange={e=>setServId(e.target.value)} required>
                    <option value="">Seleccionar servicio</option>
                    {servicios.map(s=>(
                      <option key={s._id} value={s._id}>{s.nombre} (${s.precio})</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="primary">Confirmar Turno</Button>
                </div>

                <div className="text-center mt-3">
                  <Button variant="link" className="p-0" onClick={() => navigate(-1)}>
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
}
