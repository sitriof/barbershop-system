//src/views/GestionarHorario.jsx

import React, { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Table, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NavbarBarberShop from '../components/NavbarBarberShop';
import api from '../utils/api';

export default function GestionarHorario() {
  const navigate = useNavigate();
  const [horario, setHorario] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api.get('/horarios')
       .then(r => setHorario(r.data))
       .catch(() => setMsg({ type: 'danger', text: 'Error al cargar horario' }));
  }, []);

  if (!horario) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center">
        {msg
          ? <Alert variant="danger">{msg.text}</Alert>
          : <Spinner animation="border" />
        }
      </div>
    );
  }

  const dias  = horario.dias.map(d => d.dia);
  const horas = horario.dias[0].slots.map(s => s.hora);

  const isOn = (d,h) => horario.dias.find(x => x.dia === d)
                                    .slots.find(s => s.hora === h).disponible;

  const toggle = (d,h) => {
    setHorario(prev => ({
      ...prev,
      dias: prev.dias.map(day =>
        day.dia !== d ? day : {
          ...day,
          slots: day.slots.map(s =>
            s.hora !== h ? s : { ...s, disponible: !s.disponible })
        }
      )
    }));
  };

  const guardar = async () => {
    setGuardando(true);
    try {
      await api.put('/horarios', { dias: horario.dias });
      setMsg({ type: 'success', text: 'Horario actualizado' });
    } catch {
      setMsg({ type: 'danger', text: 'Error al guardar' });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <NavbarBarberShop />

      <Container className="flex-grow-1 py-5">
        <Row className="justify-content-center">
          <Col lg={9}>
            <Card className="shadow-sm p-4">
              <h4 className="mb-4 text-primary">Gestionar Horarios de Atención</h4>

              {msg && <Alert variant={msg.type}>{msg.text}</Alert>}

              <Table bordered responsive>
                <thead>
                  <tr>
                    <th>Hora</th>
                    {dias.map(d => <th key={d} className="text-center">{d}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {horas.map(h => (
                    <tr key={h}>
                      <td><strong>{h}</strong></td>
                      {dias.map(d => (
                        <td key={d} className="text-center">
                          <Form.Check
                            type="switch"
                            checked={isOn(d,h)}
                            onChange={() => toggle(d,h)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="d-flex justify-content-between">
                <Button variant="dark" onClick={() => navigate('/barbero')}>
                  Volver la Menú Principal
                </Button>

                <Button onClick={guardar} disabled={guardando}>
                  {guardando ? 'Guardando…' : 'Guardar Cambios'}
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
