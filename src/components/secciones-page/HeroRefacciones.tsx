import Image from "next/image";
import styles from "./HeroRefacciones.module.css"

export default function HeroRefacciones () {
     const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
    return (
        <section className={styles.refacciones}>
         <div className={styles.textContainer}>
            <h1>REFACCIONES</h1>
            
        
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