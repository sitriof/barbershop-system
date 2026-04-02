import React, { useEffect, useState } from 'react';
import { Container, Row, Col, ListGroup, Card, Button, Alert, Spinner, Form } from 'react-bootstrap';
import NavbarBarberShop from '../components/NavbarBarberShop';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const diasES = ['todos','Lun','Mar','Mié','Jue','Vie','Sáb'];

export default function GestionarAgenda() {
  const { getUsuario } = useAuth();
  const navigate = useNavigate();

  const [turnos, setTurnos]         = useState([]);
  const [seleccionado, setSel]      = useState(null);
  const [msg, setMsg]               = useState('');
  const [tipo, setTipo]             = useState('info');
  const [cargando, setCargando]     = useState(true);

  const [fEstado, setFEstado]       = useState('todos');
  const [fDia,    setFDia]          = useState('todos');   // ← filtro día

  useEffect(() => {
    const usr = getUsuario();
    if (!usr || usr.rol !== 'barbero') return navigate('/');
    cargarAgenda();
  }, []);

  const cargarAgenda = async () => {
    setCargando(true);
    try {
      const res = await fetch('http://localhost:3000/api/reportes/agenda-con-precio');
      const data = await res.json();
      setTurnos(data);
    } catch {
      setMsg('Error al cargar agenda'); setTipo('danger');
    } finally { setCargando(false); }
  };


    /* --- helpers de filtrado --- */
  const aplicaFiltros = t =>
    (fEstado==='todos'||t.estado===fEstado) &&
    (fDia==='todos'|| diaDeISO(t.fecha)===fDia);

  const diaDeISO = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);   // 2025, 6, 22
    const local = new Date(y, m - 1, d);           // usa zona local
    return ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'][local.getDay()];
  };
  const listaFiltrada = turnos.filter(aplicaFiltros);

  /* Recaudación */
  const total = listaFiltrada.reduce((acc,t)=> acc + (t.servicio_id?.precio||0),0);


  const actualizarEstado = async (turnoId, estado) => {
    try {
      const res = await fetch(`http://localhost:3000/api/turnos/estado/${turnoId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al actualizar');

      setMensaje(`Turno marcado como "${estado}"`);
      setTipoAlerta('success');
      setSeleccionado(null);
      cargarAgenda();
    } catch (err) {
      setMensaje(err.message);
      setTipoAlerta('danger');
    }
  };

  const handleEliminarCancelados = async () => {
    if (!window.confirm('¿Estás seguro de eliminar permanentemente los turnos cancelados o atendidos?')) return;

    try {
      const res = await fetch('http://localhost:3000/api/turnos/eliminar-cancelados-o-atendidos', {
        method: 'DELETE',
      });

      const data = await res.json();
      setMensaje(data.mensaje || 'Turnos eliminados');
      setTipoAlerta('success');
      setSeleccionado(null);
      cargarAgenda();
    } catch (err) {
      setMensaje('Error al eliminar los turnos cancelados o atendidos');
      setTipoAlerta('danger');
    }
  };

return (
  <div className="d-flex flex-column min-vh-100">
    <NavbarBarberShop />

    <Container className="flex-grow-1 py-4">
      <h4 className="text-center text-primary mb-4">
        Gestionar Agenda de Turnos
      </h4>

      {msg && <Alert variant={tipo}>{msg}</Alert>}

      <Row>
        {/* ─────────────────────────── Listado ─────────────────────────── */}
        <Col md={5}>
          <Card className="p-3 shadow-sm">
            <h6 className="mb-3">Turnos Programados</h6>

            {/* Filtros */}
            <Form className="mb-3">
              <Form.Label>Filtrar por estado:</Form.Label>
              <Form.Select
                value={fEstado}
                onChange={(e) => setFEstado(e.target.value)}
                className="mb-2"
              >
                <option value="todos">Todos</option>
                <option value="pendiente">Pendientes</option>
                <option value="atendido">Atendidos</option>
                <option value="cancelado">Cancelados</option>
              </Form.Select>

              <Form.Label>Filtrar por día:</Form.Label>
              <Form.Select
                value={fDia}
                onChange={(e) => setFDia(e.target.value)}
              >
                {diasES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </Form.Select>
            </Form>

            {/* Lista de turnos */}
            {cargando ? (
              <div className="text-center">
                <Spinner animation="border" />
              </div>
            ) : listaFiltrada.length === 0 ? (
              <Alert variant="info">No hay turnos para mostrar</Alert>
            ) : (
              <ListGroup>
                {listaFiltrada.map((t) => (
                  <ListGroup.Item
                    key={t._id}
                    action
                    active={seleccionado?._id === t._id}
                    onClick={() => setSel(t)}
                  >
                    {t.fecha} – {t.hora} – {t.cliente_id?.nombre}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </Card>

          {/* Recaudación */}
          {!cargando && (
            <Alert variant="success" className="mt-3">
              Recaudación del listado:{' '}
              <strong>${total.toLocaleString()}</strong>
            </Alert>
          )}
        </Col>

        {/* ─────────────────────────── Detalle ─────────────────────────── */}
        <Col md={7}>
          <Card className="p-3 shadow-sm">
            <h6 className="mb-3">Detalles del Turno</h6>

            {seleccionado ? (
              <>
                <p>
                  <strong>Cliente:</strong>{' '}
                  {seleccionado.cliente_id?.nombre}
                </p>
                <p>
                  <strong>Teléfono:</strong>{' '}
                  {seleccionado.cliente_id?.telefono}
                </p>
                <p>
                  <strong>Servicio:</strong>{' '}
                  {seleccionado.servicio_id?.nombre}
                </p>
                <p>
                  <strong>Precio:</strong> $
                  {seleccionado.servicio_id?.precio}
                </p>
                <p>
                  <strong>Fecha:</strong> {seleccionado.fecha}
                </p>
                <p>
                  <strong>Hora:</strong> {seleccionado.hora}
                </p>
                <p>
                  <strong>Estado:</strong> {seleccionado.estado}
                </p>

                <div className="d-flex gap-2 flex-wrap">
                  <Button
                    variant="success"
                    onClick={() =>
                      actualizarEstado(seleccionado._id, 'atendido')
                    }
                  >
                    Marcar como Atendido
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() =>
                      actualizarEstado(seleccionado._id, 'cancelado')
                    }
                  >
                    Cancelar Turno
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setSel(null)}
                  >
                    Limpiar
                  </Button>
                </div>
              </>
            ) : (
              <Alert variant="secondary">
                Selecciona un turno para ver detalles
              </Alert>
            )}
          </Card>
        </Col>
      </Row>

      {/* ──────────────────────── Botones base ──────────────────────── */}
      <div className="text-center mt-4 d-flex flex-column align-items-center gap-3">
        <Button variant="dark" onClick={() => navigate('/barbero')}>
          Volver al Menú Principal
        </Button>
        <Button variant="outline-danger" onClick={handleEliminarCancelados}>
          Eliminar Turnos Cancelados o Atendidos
        </Button>
      </div>
    </Container>
  </div>
);

};
