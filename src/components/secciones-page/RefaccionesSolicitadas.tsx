 import Image from "next/image"
 import styles from "./RefaccionesSolicitadas.module.css"
 
 
 export default function RefaccionesSolicitadas () {
    return (
        <section>
     <div className={styles.containerYBeneficios}>

            <div className={styles.containerImage}>
                <Image 
                src="/refacciones1.jpeg"
                alt="Sobre Nosotros 1"
                width={200}
                height={200}

                priority
                className={styles.imageStyle1}
                ></Image>
                  <Image 
                src="/refacciones2.jpeg"
                alt="Sobre Nosotros 3"
                 width={210}
                height={210}
                priority
                className={styles.imageStyle2}
                ></Image>

                  <Image 
                src="/refacciones3.jpeg"
                alt="sobre Nosotros 4"
                 width={200}
                height={250}
                priority
                className={styles.imageStyle3}
                ></Image>

            </div>
          <div className={styles.beneficiosContainer}>
            <h1 className={styles.beneficiosTitulo}>Nuestras refacciones más solicitadas</h1>
            <ul className={styles.listabeneficios}>
                <li className= {styles.beneficiosItem}>
          
               <div className={styles.textoBeneficio}>
                   <strong>Inyectores, bombas, actuadores, turbos.</strong> 
                       <p>En Laboratorio Diesel Vega, ofrecemos una amplia variedad de kits de ligas y refacciones para:</p>
                     </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
               
                 <p><strong>Inyectores:</strong> Kits de ligas internas y externas para cualquier tipo de inyector</p>
                 </div>

                </li>
                <li className= {styles.beneficiosItem}>
                    <div className={styles.textoBeneficio}>
                        <p><strong>Bombas: </strong>Kits de ligas y refacciones para bombas de inyección</p>
              </div>
                </li>
                     
                 <li className= {styles.beneficiosItem}>
                           <div className={styles.textoBeneficio}>
          <p><strong>Juntas</strong> </p>
                </div>
                </li>
                <li className= {styles.beneficiosItem}>
                            <div className={styles.textoBeneficio}>
                <p>  <strong> Estrellas</strong> </p>
                    </div>
                </li>

                <li className= {styles.beneficiosItem}>
                            <div className={styles.textoBeneficio}>
              <p>   <strong>Toberas</strong> </p> 
                    </div>
                </li>
                  <li className= {styles.beneficiosItem}>
                            <div className={styles.textoBeneficio}>
                  <strong>Y muchas otras refacciones más... </strong> 
                    </div>
                </li>
                 
              

            </ul>  
            
        </div>
        </div>
        </section>
    )
 }
