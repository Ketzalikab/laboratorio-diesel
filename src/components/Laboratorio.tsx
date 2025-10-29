import styles from './Laboratorio.module.css'
import Image from 'next/image';

export default function Laboratorio () {
    
        const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
      
    return (
        <section id="taller" className={styles.laboratorio}>
            <div className={styles.textContainer}>
            <h1>LABORATORIO </h1>
            <h1>DIESEL</h1>
            <h1>VEGA</h1>

               <p className={styles.eslogan}>&quot;Los Problemas de su unidad no son suyos, son nuestros&quot;</p>
    
               <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Agenda tu diagnóstico
                </a>
                </div>

 <div className={styles.containerImage}>
            <Image
            src="/Laboratorio.jpeg"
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