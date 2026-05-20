import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import './index.css';

import { Layout } from './components/Layout';

import { Dashboard } from './pages/Dashboard';
import { Empresas } from './pages/Empresas';
import { Campanhas } from './pages/Campanhas';
import { Setores } from './pages/Setores';
import { Login } from './pages/Login';
import { Responder } from './pages/Responder';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/campanhas" element={<Campanhas />} />
          <Route path="/setores" element={<Setores />} />
          <Route path="/login" element={<Login />} />
          <Route path="/responder" element={<Responder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);