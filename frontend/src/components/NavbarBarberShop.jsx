// src/components/NavbarBarberShop.jsx
import React from 'react';
import { Button } from 'react-bootstrap';
import logo from '../assets/logo.png';

const NavbarBarberShop = () => {
  return (
    <div
      className="shadow-lg rounded-pill mx-auto d-flex align-items-center justify-content-between px-4 py-2"
      style={{
        marginTop: '30px',
        width: '90%',
        maxWidth: '700px',
        background: 'linear-gradient(90deg, #003366, #CC0000)',
        color: 'white',
      }}
    >
      {/* Logo */}
      <div className="d-flex align-items-center" style={{ flex: 1 }}>
        <img
          src={logo}
          alt="Logo"
          width="80"
          height="80"
          className="me-2"
          style={{ borderRadius: '50%', backgroundColor: 'white', padding: '3px' }}
        />
      </div>

      {/* Nombre centrado */}
      <div
        className="text-center fw-bold"
        style={{ flex: 2, fontSize: '1.3rem', color: 'white' }}
      >
        BarberShop App
      </div>

      {/* Botón instalar (opcional) */}
      <div className="text-end" style={{ flex: 1 }}>
        <Button
          variant="light"
          size="sm"
          style={{
            fontWeight: 'bold',
            color: '#003366',
            borderColor: 'white',
          }}
        >
          Instalar App
        </Button>
      </div>
    </div>
  );
};

export default NavbarBarberShop;
