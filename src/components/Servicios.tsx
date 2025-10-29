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
                    src="/TallerMecanico.jpeg"
                    alt= "Taller Mecanico"
                       width={325}
                    height={325}
                    />
                    <div className={styles.textContainer}>
                        
                        <h2>Taller Mecánico</h2>
                       
                        <p>Ofrecemos servicios especializados para el mantenimiento y reparación de motores diésel:</p>
                        
                        <ul className={styles.listaServiciosTaller}>
                            <li className={styles.serviciosItem}>
                                Servicio Mecánico Especializado: Reparación y mantenimiento general de motores diésel.
                            </li>
                             <li className={styles.serviciosItem}>
                                Monitoreo de Motor por Computadora: Diagnóstico avanzado mediante tecnología especializado
                            </li>

                            
                        </ul>
                       
                        
                            <p className={styles.leerMas}>Leer más</p>
                            
                    
                    </div>
                </div>
            </div>
</Link>
   <Link href="/servicios/laboratorio-inyeccion" className={styles.cardLink}>
              <div className={styles.laboratorioInyeccion}>
                <div className={styles.containerImage}>
                    <Image
                    src="/LaboratorioInyeccion.jpeg"
                    alt= "Laboratorio de Inyeccion"
                    width={325}
                    height={325}
                    />
                    <div className={styles.textContainer}>
                       
                        <h2>Laboratorio de inyección</h2>
                     
                        <p>Contamos con tecnología y personal capacitado para la reparación de sistemas de inyección: </p>
                        
                        <ul className={styles.listaServiciosInyeccion}>
                            <li className={styles.serviciosItem}>
                                Reparación de Sistemas de Inyección: Diagnóstico y solución de fallas en sistemas diésel.
                            </li>
                             <li className={styles.serviciosItem}>
                                Reparación de Bombas de Inyección: Mantenimiento y ajuste de bombas mecánicas y electrónicas.
                            </li>

                            
                        </ul>
                       
                   
                       <p className={styles.leerMas}>Leer más</p>
                          
                    </div>
                </div>
            </div>
            </Link>


             <Link href="/servicios/refacciones" className={styles.cardLink}>
              <div className={styles.refacciones}>
                <div className={styles.containerImage}>
                    <Image
                    src="/Refacciones.jpeg"
                    alt= "Refacciones"
                     width={325}
                    height={325}
                   />

                   
                    <div className={styles.textContainer}>
                
                        <h2>Refacciones</h2>
                       
                        <p>En Laboratorio Diesel Vega, contamos con una amplia variedad de refacciones y repuestos para sistemas de inyección Diesel, incluyendo:</p>
                       
                        <ul className={styles.listaServiciosRefacciones}>
                            <li className={styles.serviciosItem}>
                               Inyectores
                            </li>
                             <li className={styles.serviciosItem}>
                               Turbos
                            </li>
                            <li className={styles.serviciosItem}>
                               Bombas
                            </li>

                             <li className={styles.serviciosItem}>
                               Actuadores
                            </li>
                            <li className={styles.serviciosItem}>
                               Sensores
                            </li>

                        </ul>
                       

                            <p className={styles.leerMas}>Leer más</p>
                        
                    
                    </div>
                </div>
            </div>

         
          
              </Link>
               </div>
            
               <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Agenda tu diagnóstico
                </a>
               

             </section>
        
    );
}