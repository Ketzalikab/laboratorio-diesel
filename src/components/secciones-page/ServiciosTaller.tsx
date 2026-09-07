import styles from './ServiciosTaller.module.css'


export default function ServiciosTaller () {
    return(
        <section>
             <div className={styles.containerYBeneficios}>
                <div className={styles.containerTex}>
                <h1>¿Qué marcas de sistemas de inyección manejamos?</h1>
             </div>
             
        <div className={styles.beneficiosContainer}>
            <ul className={styles.listabeneficios}>
                <li className= {styles.beneficiosItem}>
                <div className={styles.textoBeneficio}>
           <p> <strong>Bosch: </strong>Líder en la industria automotriz, conocida por su calidad y innovación.</p> 
                   
                   </div>
                </li>
                 <li className= {styles.beneficiosItem}>
                       <div className={styles.textoBeneficio}>
                     <p><strong>Delphi:</strong> Diagnóstico avanzado mediante tecnología especializada.</p>
                 </div>
                </li>
                <li className= {styles.beneficiosItem}>
                     <div className={styles.textoBeneficio}>
                        <p><strong>Denso: </strong>Proveedor global de tecnologías avanzadas para la industria automotriz.</p>
                        
                        
              </div>
                </li>
                     
                 <li className= {styles.beneficiosItem}>
                          <div className={styles.textoBeneficio}>
     <p>  <strong>Cummins: </strong>  Fabricante líder de motores diesel y sistemas de propulsión.</p>
          </div>
                </li>
                <li className= {styles.beneficiosItem}>
                         <div className={styles.textoBeneficio}>
             <p>  <strong>  Caterpillar (CAT):  </strong> Líder en la industria de la construcción y minería. </p>
                    </div>
                </li>
                 
               <li className= {styles.beneficiosItem}>
                         <div className={styles.textoBeneficio}>
             <p>  <strong>  John Deere Perkins: </strong> Fabricante de equipos agrícolas y de construcción.</p>
                    </div>
                </li>

                   <li className= {styles.beneficiosItem}>
                         <div className={styles.textoBeneficio}>
             <p>  <strong>  Stanadyne: </strong> Fabricante de bombas e inyectores de combustible para motores diésel y de gasolina.</p>
                    </div>
                </li>
            </ul>  
            
        </div>
        </div>

        </section>
    )
}