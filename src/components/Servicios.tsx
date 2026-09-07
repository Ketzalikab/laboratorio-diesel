import styles from './Servicios.module.css'
import Image from 'next/image';
import Link from 'next/link';


export default function Servicios () {
    
   const numeroWhatsApp ='5519084019';
  const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';

  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
   return (
        <section id="servicios" className={styles.servicios}>
         <h1> Servicios </h1>
            <div className={styles.serviciosContainer}>
                
                <Link href="/servicios/taller-mecanico" className={styles.cardLink}>
                    <div className={styles.tallerMecanico}>
                        <div className={styles.containerImage}>
                            <Image
                                src="/sobreNosotros1_cleanup.webp"
                                alt="Taller Mecanico"
                                 width={550}  
                                height={550}
                                priority
                                className={styles.servicioImagen} // AÑADIDO
                                
                            />
                            <div className={styles.textContainer}>
                                <h2>Taller Mecánico</h2>
                                {/* <p>Ofrecemos servicios...</p> */}
                                {/* <ul className={styles.listaServiciosTaller}>...</ul> */}
                                <p className={styles.leerMas}>Leer más</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href="/servicios/laboratorio-inyeccion" className={styles.cardLink}>
                    <div className={styles.laboratorioInyeccion}>
                        <div className={styles.containerImage}>
                            <Image
                                src="/LaboratorioInyeccion_cleanup.webp"
                                alt="Laboratorio de Inyeccion"
                               width={550}  
                                height={550}
                                priority
                                className={styles.servicioImagen} // AÑADIDO
                            />
                            <div className={styles.textContainer}>
                                <h2>Laboratorio de inyección</h2>
                                {/* <p>Contamos con tecnología...</p> */}
                                {/* <ul className={styles.listaServiciosInyeccion}>...</ul> */}
                                <p className={styles.leerMas}>Leer más</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href="/servicios/refacciones" className={styles.cardLink}>
                    <div className={styles.refacciones}>
                        <div className={styles.containerImage}>
                            <Image
                                src="/bombaDiesel_cleanup.jpeg"
                                alt="Refacciones"
                                   width={550}  
                                height={550}
                                priority
                                className={styles.servicioImagen} // AÑADIDO
                            />
                            <div className={styles.textContainer}>
                                <h2>Refacciones</h2>
                                {/* <p>En Laboratorio Diesel Vega...</p> */}
                                {/* <ul className={styles.listaServiciosRefacciones}>...</ul> */}
                                <p className={styles.leerMas}>Leer más</p>
                            </div>
                        </div>
                    </div>
                </Link>

            </div>
            
          
             </section>
        
    );
}