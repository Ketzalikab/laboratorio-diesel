import Image from "next/image"
import styles from "./RefaccionesDisponibles.module.css"



export default function RefaccionesDisponibles () {
   
    return(
        <section>
              <div className={styles.containerYBeneficios}>
                <div className={styles.containerTex}>
                <p><strong>¿Qué tipo de refacciones diesel hay disponibles?</strong></p>
                
             </div>

             
         <div className={styles.beneficiosContainer}>
            <p className={styles.listaIntro}> 
      <strong>En Laboratorio Diesel Vega contamos con una amplia variedad de refacciones y repuestos...</strong>
    </p>
            <ul className={styles.listabeneficios}>
           

                   
                <li className= {styles.beneficiosItem}>
                   
                  <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                   <strong>Inyectores</strong>
                  
                </li>
                 <li className= {styles.beneficiosItem}>
                            <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                   <strong>Turbos</strong>
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong>Bombas </strong>
                </li>
                      
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Actuadores </strong>
                </li>
                <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Sensores </strong> 
                </li>
                 <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Empaques</strong>
                </li>

                  <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Kits de ligas para inyectores y bombas</strong>
                </li>
                  <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Juntas para bombas</strong>
                </li>
                  <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong>Válvulas</strong>
                </li>
                  <li className= {styles.beneficiosItem}>
                          <Image 
            src="/tick-circle.png"
            alt="Checkmark"
            width={24}
            height={24} 
        />
                  <strong> Toberas</strong>
                </li>
                  
            </ul>  
            <p className={styles.listaOutro}>
      Y muchos más repuestos y refacciones para satisfacer las necesidades de nuestros clientes.
    </p>
            </div>
       </div>
       
           
        </section>
    )
}

 
  
  
  