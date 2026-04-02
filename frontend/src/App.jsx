// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Login                from './views/Login';
import Registro             from './views/Registro';
import Cliente              from './views/Cliente';
import Barbero              from './views/Barbero';

import ConfigurarPerfil     from './views/ConfigurarPerfil';
import ConsultarHorarios    from './views/ConsultarHorarios';
import SolicitarTurno       from './views/SolicitarTurno';
import ColaEsperaCliente    from './views/ColaEsperaCliente';
import CancelarTurno        from './views/CancelarTurno';
import GestionarSolicitudes from './views/GestionarSolicitudes';
import GestionarAgenda      from './views/GestionarAgenda';
import GestionarHorario     from './views/GestionarHorario';

export default function App () {
  return (
    <Routes>
      <Route path="/"                    element={<Login />} />
      <Route path="/registro"            element={<Registro />} />
      <Route path="/cliente"             element={<Cliente />} />
      <Route path="/barbero"             element={<Barbero />} />
      <Route path="/configurar-perfil"   element={<ConfigurarPerfil />} />
      <Route path="/consultar-horarios"  element={<ConsultarHorarios />} />
      <Route path="/solicitar-turno"     element={<SolicitarTurno />} />
      <Route path="/cola-espera"         element={<ColaEsperaCliente />} />
      <Route path="/cancelar-turno"      element={<CancelarTurno />} />
      <Route path="/gestionar-solicitudes" element={<GestionarSolicitudes />} />
      <Route path="/gestionar-agenda"    element={<GestionarAgenda />} />
      <Route path="/gestionar-horario"   element={<GestionarHorario />} />
    </Routes>
  );
}
