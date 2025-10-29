

import styles from './page.module.css'



import HeroRefacciones from '@/components/secciones-page/HeroRefacciones';
import RefaccionesDisponibles from '@/components/secciones-page/RefaccionesDisponibles';
import RefaccionesSolicitadas from '@/components/secciones-page/RefaccionesSolicitadas';
import EnvioRefacciones from '@/components/secciones-page/EnvioRefacciones';

export default function TallerMecanico() {
     
    return (
        
        <div
        
        className={styles.taller}>
          <HeroRefacciones />
 
        <RefaccionesDisponibles />

        <RefaccionesSolicitadas/>
        
        <EnvioRefacciones/>
       
        </ div>

    
       
    );
}