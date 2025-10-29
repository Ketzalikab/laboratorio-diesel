import styles from './EquiposyTecnologia.module.css'
import Image from 'next/image';
import Link from 'next/link';


export default function EquiposyTecnologia () {
    
 
    return (
        <section id="servicios" className={styles.servicios}>
         <h1> Equipos y tecnología especializada </h1>
            <div className={styles.serviciosContainer}>
            <div className={styles.tallerMecanico}>
                <div className={styles.containerImage}>
                    <Image
                    src="/inyectores1.jpeg"
                    alt= "Taller Mecanico"
                       width={325}
                    height={405}
                    ></Image>
                    <div className={styles.textContainer}>
                    
                        <h2>Máquinas especializadas</h2>
                     
                        <p>Tenemos máquinas necesarias para reparar y calibrar sistemas de inyección Diesel.</p>
                        
                        
                    </div>
                </div>
            </div>

              <div className={styles.laboratorioInyeccion}>
                <div className={styles.containerImage}>
                    <Image
                    src="/inyectores2.jpeg"
                    alt= "Laboratorio de Inyeccion"
                    width={325}
                    height={325}
                    ></Image>
                    <div className={styles.textContainer}>
                       
                        <h2>Bancos de prueba </h2>
                        
                        <p>Contamos con bancos de prueba para inyectores y bombas de inyección, lo que nos permite simular condiciones reales de funcionamiento. </p>
                        
                      
                    </div>
                </div>
            </div>

                      <div className={styles.laboratorioInyeccion}>
                <div className={styles.containerImage}>
                    <Image
                    src="/inyectores3.jpeg"
                    alt= "Laboratorio de Inyeccion"
                    width={325}
                    height={325}
                    ></Image>
                    <div className={styles.textContainer}>
                        
                        <h2>Bancos de calibración</h2>
                        
                        <p>Tenemos bancos de calibración para bombas y inyectores, lo que nos permite ajustar y calibrar con precisión. </p>
                        
                      
                    </div>
                </div>
            </div>
             
              <div className={styles.refacciones}>
                <div className={styles.containerImage}>
                    <Image
                    src="/inyectores4.jpeg"
                    alt= "Refacciones"
                     width={325}
                    height={405}
                    ></Image>
                    <div className={styles.textContainer}>
                     
                        <h2>Lavadoras de ultrasonido</h2>
                       
                        <p>Utilizamos lavadoras de ultrasonido para limpiar y descontaminar componentes de manera efectiva.</p>
                       
                        
                
                    </div>
                </div>
            </div>
           </div>
            
            

             </section>
        
    );
}