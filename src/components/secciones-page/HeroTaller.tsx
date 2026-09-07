import Image from "next/image";
import styles from "./HeroTaller.module.css"

export default function HeroTaller () {
     const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
    return (
        <section className={styles.tallerMecanico}>
         <div className={styles.textContainer}>
            <h1>TALLER</h1>
            <h1>MECÁNICO</h1>
        
               <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Agenda tu cita
                </a>
                </div>
        
        </section>
    )
}