 import Image from "next/image"
 import styles from "./Mecanica.module.css"
 
 
 export default function Mecanica () {
    return (
        <section>
     <div className={styles.containerYBeneficios}>

            <div className={styles.containerImage}>
                <Image 
                src="/mecanica1.jpeg"
                alt="Sobre Nosotros 1"
                width={200}
                height={200}

                priority
                className={styles.imageStyle1}
                ></Image>
                  <Image 
                src="/mecanica2.jpeg"
                alt="Sobre Nosotros 3"
                 width={210}
                height={210}
                priority
                className={styles.imageStyle2}
                ></Image>

                  <Image 
                src="/mecanica3.jpeg"
                alt="sobre Nosotros 4"
                 width={250}
                height={250}
                priority
                className={styles.imageStyle3}
                ></Image>

            </div>
          <div className={styles.beneficiosContainer}>
            <ul className={styles.listabeneficios}>
                <li className= {styles.beneficiosItem}>
          
               <div className={styles.textoBeneficio}>
                   <strong>Servicio Mecánico Especializado:</strong> 
                       <p>Reparación y mantenimiento general de motores diésel.</p>
                     </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
                 <strong>Monitoreo de Motor por Computadora:</strong>
                 <p>Diagnóstico avanzado mediante tecnología especializada.</p>
                 </div>

                </li>
                <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
                        <p>En <strong>Laboratorio Diesel Vega</strong>, contamos con equipos de tecnología de punta, específicamente diseñados para el sistema de inyección Diesel. Estos equipos son:</p>
              </div>
                </li>
                     
                 <li className= {styles.beneficiosItem}>
                           <div className={styles.textoBeneficio}>
          <strong>Originales:</strong> Son equipos auténticos y autorizados por los fabricantes de sistemas de inyección.
                </div>
                </li>
                <li className= {styles.beneficiosItem}>
                            <div className={styles.textoBeneficio}>
                  <strong> Específicos:</strong> Están diseñados específicamente para el sistema de inyección Diesel, lo que garantiza una precisión y eficacia óptimas.
                    </div>
                </li>
                 

            </ul>  
            
        </div>
        </div>
        </section>
    )
 }
