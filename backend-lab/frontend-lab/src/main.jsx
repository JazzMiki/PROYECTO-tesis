import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Perfil from './pages/Perfil.jsx';
import Login from './pages/LoginPage.jsx';
import Register from './pages/RegisterPage.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PacientePage from './pages/PacientePage.jsx';
import MedicoPage from './pages/MedicoPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<BrowserRouter>
<Routes>
<Route path="/" element={<Login />} />
<Route path="/login" element={<Login/>} />
<Route path="/perfil" element={<Perfil />} />
<Route path="/register" element={<Register />}/>
<Route path="/paciente" element={<PacientePage />} />
<Route path="/medico" element={<MedicoPage />} />
<Route path="/admin" element={<AdminPage />} />
</Routes>
</BrowserRouter>
</React.StrictMode>

);

 