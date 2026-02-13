import React from 'react';
import { Helmet } from 'react-helmet';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Home from '@/pages/Home';
import Agendamento from '@/pages/Agendamento';
import Admin from '@/pages/Admin';

function App() {
  return (
    <>
      <Helmet>
        <title>Rapha Ramos - Salão de Beleza e Terapia Capilar</title>
        <meta name="description" content="Salão de beleza Rapha Ramos oferece serviços especializados em cabelo, unha, design de sobrancelhas e terapia capilar. Agende seu horário!" />
      </Helmet>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agendamento" element={<Agendamento />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
      <Toaster />
    </>
  );
}

export default App;