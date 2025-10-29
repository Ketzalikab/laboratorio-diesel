import Image from "next/image"
import styles from "./ServiciosEspecializados.module.css"



export default function ServiciosEspecializados () {
    return(
        <section>
              <div className={styles.containerYBeneficios}>
                <div className={styles.containerTex}>
                <p><strong>¿Qué servicios especializados ofrece el taller?</strong></p>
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
                   <strong>Recepción del trabajo: Recibimos el equipo o vehículo que requiere reparación o mantenimiento.</strong>
                  
                </li>
                 <li className= {styles.beneficiosItem}>
                            <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                   <strong>Diagnóstico: Realizamos un diagnóstico detallado para identificar el problema y determinar la solución más adecuada.</strong>
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Autorización del cliente: Obtenemos la autorización del cliente antes de realizar cualquier reparación o mantenimiento. </strong>
                </li>
                      
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong>  Reparación: Nuestros técnicos especializados realizan la reparación o mantenimiento necesario. </strong>
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Entrega: Entregamos el equipo o vehículo reparado y listo para su uso </strong> 
                </li>
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong>  Garantía: Ofrecemos una garantía para asegurar la satisfacción del cliente y proteger su inversión.</strong>
                </li>

            </ul>  
            
            </div>
       </div>
           
        </section>
    )
}

 
  
  
  
 