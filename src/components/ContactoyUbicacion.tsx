import styles from './ContactoyUbicacion.module.css'

import Image from 'next/image';

export default function ContactoyUbicacion() {
     const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
      
    return (
        <section id="contactoyUbicacion" className={styles.contactoyUbicacion}>
        <h1>Contacto y Ubicación</h1>
        <div className={styles.contentWrapper}>
            <div className={styles.mapContainer}>
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3764.3768282349934!2d-98.9737074!3d19.352829500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e281529e91b5%3A0x6e79a1c760a2f5c1!2sLABORATORIO%20DIESEL%20VEGA!5e0!3m2!1ses!2smx!4v1761010792970!5m2!1ses!2smx" width="600" height="450" 
                  style={{border:0}} 
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade">

                  </iframe>
                </div>
                <div className={styles.infoContainer}>
        <div className={styles.direccion}>
        <p>
            <strong>con, Flores Magon, Carr. Federal México-Texcoco km. 19.5, Los Reyes, 56400 Los Reyes Acaquilpan, Méx.</strong>
        </p>
        </div>
      <div className={styles.infoItem}>
            <Image
            src="/Horario.png"
            alt="Horario"
            width={50}
            height={50}
            />
            <div className={styles.infoText}>
            <p> Lunes 8:30am-5:30pm</p>
            <p> Martes 8:30am-5:30pm</p>
            <p> Miércoles 8:30am-5:30pm</p>
            <p> Jueves 8:30am-5:30pm</p>
            <p> Viernes 8:30am-5:30pm</p>
            <p> Sábado 9am-2pm</p>
            <p> Domingo Cerrado</p>
         </div>
        </div>

       <div className={styles.infoItem}>
             <Image
            src="/Telefono.png"
            alt="Telefono"
            width={50}
            height={50}
            />
            <div className={styles.infoText}>
            <p><a href="tel:5519084019" className={styles.contactLink}>
                55 1908 4019
                    </a>
                </p>
        </div>
        </div>

        <div className={styles.infoItem}>
             <Image
            src="/Email.png"
            alt="Email"
            width={50}
            height={50}
            />
            <div className={styles.infoText}>
            <p><a href="mailto:laboratoriodieselvega@gmail.com" className={styles.contactLink}>
                        laboratoriodieselvega@gmail.com
                    </a>
                    
                    </p>
        </div>
        </div>
        
               <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Agenda tu diagnóstico
                </a>
                </div>
                </div>
        </section>
    );
}