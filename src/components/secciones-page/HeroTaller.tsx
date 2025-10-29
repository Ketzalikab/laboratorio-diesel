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
        <div className={styles.containerImage}>
            <Image
            src="/TallerMecanico2.jpeg"
            alt="Imagen de Empresa"
            fill
            objectFit="contain" 
          sizes="(max-width: 768px) 100vw, 50vw"
            priority
           
            className={styles.labImage}
            />
            
        </div>
        </section>
    )
}