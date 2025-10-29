import styles from './SobreNosotros.module.css'
import Image from 'next/image'

export default function SobreNosotros () {
       const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
      
    return (
        <section id="sobreNosotros" className={styles.sobreNosotros}>
            <h1>Sobre Nosotros</h1>
            <div className={styles.sobrenosotros}>
                <p> En Laboratorio Diesel Vega, somos una empresa líder en el sector de los sistemas de inyección Diesel, especializada en la venta, servicio y reparación de estos sistemas. Con más de 35 años de experiencia, brindamos soluciones de mantenimiento para unidades ligeras y pesadas, asegurando la eficiencia y el óptimo desempeño de cada motor. Nuestra misión es ofrecer servicios personalizados e integrales con la más alta calidad, manteniéndonos siempre a la vanguardia con tecnología avanzada y un equipo altamente capacitado. </p>
                
            </div>

            <div className={styles.containerYBeneficios}>

            <div className={styles.containerImage}>
                <Image 
                src="/sobreNosotros1.jpeg"
                alt="Sobre Nosotros 1"
                width={200}
                height={200}

                priority
                className={styles.imageStyle1}
                ></Image>
                  <Image 
                src="/sobreNosotros3.jpeg"
                alt="Sobre Nosotros 3"
                 width={210}
                height={210}
                priority
                className={styles.imageStyle2}
                ></Image>

                  <Image 
                src="/sobreNosotros4.png"
                alt="sobre Nosotros 4"
                 width={200}
                height={250}
                priority
                className={styles.imageStyle3}
                ></Image>

            </div>
          <div className={styles.beneficiosContainer}>
            <ul className={styles.listabeneficios}>
                <li className= {styles.beneficiosItem}>
                  <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                   Experiencia comprobada en reparación y mantenimiento de sistemas Diesel.
                </li>
                 <li className= {styles.beneficiosItem}>
                            <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  Personal altamente capacitado, en constante actualización.
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  Equipos de última tecnología para diagnósticos y reparaciones precisas.
                </li>
                      
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                Calidad garantizada, asegurando resultados confiables.
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
               Rapidez y eficiencia, optimizando los tiempos de entrega.
                </li>
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                Asesoría especializada, brindando soluciones personalizadas a nuestros clientes.
                </li>

            </ul>  
            <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Contáctanos
                </a>
            </div>
        </div>
           
        </section>
    )
}