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

         <div className={styles.marquesinaWrapper}>
            <ul className={styles.listabeneficios}>
           

                   
                <li className= {styles.beneficiosItem}>
                  <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                 
                  <Image 
            src="/inyector1.png"
            alt="Checkmark"
            width={100}
            height={100} 
        />
        </div>
                <strong className={styles.nombreItem}>Inyectores</strong>
                  </div>
                </li>
               
                 <li className= {styles.beneficiosItem}>
                   <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                            <Image 
            src="/turbo1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
          </div>
          
                   <strong className={styles.nombreItem}>Turbos</strong>
                   </div>

                </li>
                <li className= {styles.beneficiosItem}>
                     <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/bomba1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Bombas </strong>
                  </div>
                </li>
               

                      
                 <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/actuador1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
              <strong className={styles.nombreItem}> Actuadores </strong>
              </div>

                </li>
                <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/sensor1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>  Sensores </strong> 
                  </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                   <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/empaques1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
               <strong className={styles.nombreItem}> Empaques</strong>
                  </div>

                </li>

                  <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/kit1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Kits de ligas para inyectores y bombas</strong>
                  </div>
                </li>

                  <li className= {styles.beneficiosItem}>
                     <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/junta1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
               <strong className={styles.nombreItem}>Juntas para bombas</strong>
               </div>

                </li>
                  <li className= {styles.beneficiosItem}>
                      <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/valvulas1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Válvulas</strong>
                 </div>

                </li>
                  <li className= {styles.beneficiosItem}>
                        <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/toberas1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                <strong className={styles.nombreItem}>Toberas</strong>
                </div>
                </li>

               {/*se repiten*/}
                 <li className= {styles.beneficiosItem}>
                  <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                 
                  <Image 
            src="/inyector1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                <strong className={styles.nombreItem}>Inyectores</strong>
                  </div>
                </li>
               
                 <li className= {styles.beneficiosItem}>
                   <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                            <Image 
            src="/turbo1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
          </div>
          
                   <strong className={styles.nombreItem}>Turbos</strong>
                   </div>

                </li>
                <li className= {styles.beneficiosItem}>
                     <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/bomba1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Bombas </strong>
                  </div>
                </li>
               

                      
                 <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/actuador1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
              <strong className={styles.nombreItem}> Actuadores </strong>
              </div>

                </li>
                <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
           src="/sensor1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>  Sensores </strong> 
                  </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                   <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/empaques1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
               <strong className={styles.nombreItem}> Empaques</strong>
                  </div>

                </li>

                  <li className= {styles.beneficiosItem}>
                    <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/kit1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Kits de ligas para inyectores y bombas</strong>
                  </div>
                </li>

                  <li className= {styles.beneficiosItem}>
                     <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/junta1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
               <strong className={styles.nombreItem}>Juntas para bombas</strong>
               </div>

                </li>
                  <li className= {styles.beneficiosItem}>
                      <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
             src="/valvulas1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                 <strong className={styles.nombreItem}>Válvulas</strong>
                 </div>

                </li>
                  <li className= {styles.beneficiosItem}>
                        <div className={styles.itemContent}>
                <div className={styles.imagenCircular}>
                          <Image 
            src="/toberas1.png"
            alt="Checkmark"
            width={80}
            height={80} 
        />
        </div>
                <strong className={styles.nombreItem}>Toberas</strong>
                </div>
                </li>
               

            </ul>  
            </div>
            <p className={styles.listaOutro}>
      Y muchos más repuestos y refacciones para satisfacer las necesidades de nuestros clientes.
    </p>
            </div>
       </div>
       
           
        </section>
    )
}

 
  
  
  