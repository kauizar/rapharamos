import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import HairTherapy from '@/components/HairTherapy';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

function Home() {
  return (
    <>
      <Helmet>
        <title>Rapha Ramos - Salão de Beleza e Terapia Capilar</title>
        <meta name="description" content="Descubra os melhores serviços de beleza com a Rapha Ramos. Especialistas em cabelo, unhas, design de sobrancelhas e terapia capilar avançada." />
        <meta name="theme-color" content="#0c0a09" />
      </Helmet>
      <div className="min-h-screen bg-stone-950 text-white">
        <Hero />
        {/* Specialties Section Removed */}
        <HairTherapy />
        <Location />
        <Footer />
      </div>
    </>
  );
}

export default Home;