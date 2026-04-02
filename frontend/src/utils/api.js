//frontend/src/utils/api.js

import axios from 'axios';
import isElectron from '../isElectron';

const baseURL = isElectron
  ? 'http://localhost:3000/api'   // o la IP/puerto donde corra tu backend
  : '/api';

const api = axios.create({ baseURL });

api.interceptors.request.use(cfg => {
  const usr = JSON.parse(localStorage.getItem('usuario') || '{}');
  if (usr.token) cfg.headers.Authorization = `Bearer ${usr.token}`;
  return cfg;
});

export default api;
