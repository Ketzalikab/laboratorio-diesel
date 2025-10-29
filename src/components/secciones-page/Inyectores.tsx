 import Image from "next/image"
 import styles from "./Mecanica.module.css"
 
 
 export default function Inyectores() {
    return (
        <section>
     <div className={styles.containerYBeneficios}>

            <div className={styles.containerImage}>
                <Image 
                src="/inyectores2.jpeg"
                alt="Sobre Nosotros 1"
                width={200}
                height={200}

                priority
                className={styles.imageStyle1}
                ></Image>
                  <Image 
                src="/inyectores1.jpeg"
                alt="Sobre Nosotros 3"
                 width={210}
                height={210}
                priority
                className={styles.imageStyle2}
                ></Image>

                  <Image 
                src="/inyectores3.jpeg"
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
          
               <div className={styles.textoBeneficio}>
                   <strong>Reparación y calibración de inyectores:</strong> 
                       <p>Aseguramos que los inyectores estén funcionando de manera óptima.</p>
                     </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
                 <strong>Reparación y calibración de bombas:</strong>
                 <p>Reparamos y calibramos bombas de inyección para asegurar un rendimiento eficiente.</p>
                 </div>

                </li>
                <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
                        <strong>Reparación y calibración de actuadores:</strong>
                        
                        <p>Ajustamos y reparamos actuadores para garantizar un funcionamiento preciso.</p>
              </div>
                </li>
                     
                 <li className= {styles.beneficiosItem}>
                           <div className={styles.textoBeneficio}>
          <strong>Servicios mecánicos</strong> 
          
      <p>  Ofrecemos servicios de reparación y mantenimiento mecánico para vehículos y equipos Diesel </p>
                </div>
                </li>
                
                 

            </ul>  
            
        </div>
        </div>
        </section>
    )
 }
