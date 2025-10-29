import styles from './EnvioRefacciones.module.css'
import Image from 'next/image';

export default function EnvioRefacciones() {
  return (
    <section id="porqueElegirnos" className={styles.porqueElegirnos}>
      <h1> Envío de Refacciones </h1>
      
      

      <div className={styles.seccionesContainer}>

      <div className={styles.itemsRow}>
        <div className={styles.seccionItem}>
          <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Servicio de envío a todo México</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Servicio rápido 
y seguro</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>Embalaje seguro 
y eficiente</strong></p>
        </div>

        <div className={styles.seccionItem}>
           <Image 
            src="/tick-circle.png" 
            alt="Checkmark"
            width={32}
            height={32}
          />
          <p><strong>El costo del envío será 
cubierto por el cliente.</strong></p>
        </div>
        </div>


     </div>
    </section>
  );
}