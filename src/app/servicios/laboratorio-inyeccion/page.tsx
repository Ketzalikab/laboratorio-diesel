
import HeroLaboratorio from '@/components/secciones-page/HeroLaboratorio';
import styles from './page.module.css'
import Inyectores from '@/components/secciones-page/Inyectores';
import ServiciosTaller from '@/components/secciones-page/ServiciosTaller';
import EquiposyTecnologia from '@/components/secciones-page/EquiposyTecnologia';

export default function TallerMecanico() {
     
    return (
        
        <div
        
        className={styles.taller}>
          <HeroLaboratorio />
 
        <Inyectores />

        <ServiciosTaller />
        
        <EquiposyTecnologia />
       
        </ div>

    
       
    );
}