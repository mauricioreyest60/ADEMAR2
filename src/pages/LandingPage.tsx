import React from 'react';
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { Location } from '../components/Location';
import { Architecture } from '../components/Architecture';
import { BuildingView } from '../components/BuildingView';
import { BeachClub } from '../components/BeachClub';
import { Amenities } from '../components/Amenities';
import { CommonAreasFloorPlan } from '../components/CommonAreasFloorPlan';
import { FloorPlan } from '../components/FloorPlan';
import { Residences } from '../components/Residences';
import { DuplexResidences } from '../components/DuplexResidences';
import { DuplexFloorPlan } from '../components/DuplexFloorPlan';
import { Finishes } from '../components/Finishes';
import { ContactForm } from '../components/ContactForm';

export const LandingPage = () => {
  return (
    <>
      <SEO 
        title="ADEMAR 2 | Apartamentos de Lujo en Coveñas | Venta de Proyecto"
        description="Venta de apartamentos exclusivos de lujo frente al mar y la ciénaga en Coveñas, Sucre. Playa privada de 20x7m, piscina infinita, jacuzzi y diseño orgánico en la Primera Ensenada, sector Punta de Piedra. ¡Contáctanos y separa el tuyo!"
        keywords="ademar coveñas, ademar 2, comprar apartamento coveñas, apartamentos de lujo coveñas, venta de apartamentos coveñas, primera ensenada coveñas, punta de piedra coveñas, apartamentos playa colombia, apartamentos perez martinez, condominio coveñas"
        canonicalPath="/"
      />
      <Hero />
      <main>
        <Location />
        <Architecture />
        <BuildingView />
        <BeachClub />
        <Amenities />
        <CommonAreasFloorPlan />
        <FloorPlan />
        <Residences />
        <DuplexFloorPlan />
        <DuplexResidences />
        <Finishes />
        <ContactForm />
      </main>
    </>
  );
};
