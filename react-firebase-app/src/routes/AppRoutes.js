import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Cadastro  from '../pages/Cadastro';
import Login     from '../pages/Login';
import Principal from '../pages/Principal';

// AppRoutes: arquivo central de roteamento da aplicação.
// Todas as rotas são declaradas aqui, mantendo o App.js limpo.
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota padrão redireciona para /login */}
        <Route path="/"          element={<Navigate to="/login" replace />} />

        <Route path="/cadastro"  element={<Cadastro />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/principal" element={<Principal />} />

        {/* Qualquer rota desconhecida volta para login */}
        <Route path="*"          element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
