
import SobreNosotros from "@/components/SobreNosotros";
import Servicios from "@/components/Servicios";
import PorqueElegirnos from "@/components/PorqueElegirnos";
import MarcasyRefacciones from "@/components/MarcasyRefacciones";
import ContactoyUbicacion from "@/components/ContactoyUbicacion";

import Laboratorio from "@/components/Laboratorio";
import Carrusel from "@/components/Carrusel";


export default function Home() {
  return (
  <>
 
  <main>
   <Laboratorio />
   <SobreNosotros />
   <Servicios />
   <MarcasyRefacciones />
   <PorqueElegirnos />
   
   <ContactoyUbicacion />
   <Carrusel />
  </main>
 
  </>
     
  );
}
