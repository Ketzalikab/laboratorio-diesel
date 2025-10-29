import styles from './PorqueElegirnos.module.css'
import Image from 'next/image';

export default function PorqueElegirnos() {
  return (
    <section id="porqueElegirnos" className={styles.porqueElegirnos}>
      <h1> ¿Por qué elegirnos? </h1>
      <p className={styles.intro}> 
       Nuestro equipo de técnicos especializados recibe capacitaciones constantes para estar actualizados sobre las últimas tecnologías y técnicas.
Obtuvimos certificaciones de marcas reconocidas en el mercado, como <strong>Stanadyne</strong> y <strong>Alliant Power</strong>.
      </p>
      

      <div className={styles.seccionesContainer}>

      
        <div className={styles.seccionItem}>
          <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Experiencia</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Personal capacitado</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Equipos de vanguardia</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Calidad en el trabajo</strong></p>
        </div>

     </div>
    </section>
  );
}