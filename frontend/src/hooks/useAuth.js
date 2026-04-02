//frontend/src/hooks/useAuth.js

import { useNavigate } from 'react-router-dom';

const useAuth = () => {
  const navigate = useNavigate();

  const getUsuario = () => {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  };

  const isAutenticado = () => !!getUsuario();

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  return {
    getUsuario,
    isAutenticado,
    cerrarSesion,
  };
};

export default useAuth;
