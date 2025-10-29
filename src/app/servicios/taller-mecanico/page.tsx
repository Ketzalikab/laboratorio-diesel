
import styles from "./page.module.css"
import HeroTaller from '@/components/secciones-page/HeroTaller';
import Mecanica from '@/components/secciones-page/Mecanica';
import ServiciosEspecializados from '@/components/secciones-page/ServiciosEspecializados';


export default function TallerMecanico() {
     
    return (
        
        <div
        
        className={styles.taller}>
          <HeroTaller />
 
        <Mecanica />

        <ServiciosEspecializados />
 
       
        </ div>

    
       
    );
}