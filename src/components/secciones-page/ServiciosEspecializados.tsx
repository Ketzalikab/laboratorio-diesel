import Image from "next/image"
import styles from "./ServiciosEspecializados.module.css"



export default function ProcesoDeServicio () {
    return(
        <section id="proceso" className={styles.proceso}>
            {/* --- TÍTULO Y PÁRRAFO NUEVOS --- */}
            <h1>Nuestro Proceso de Servicio</h1>
            <p className={styles.intro}> 
              Transparencia y eficiencia en cada etapa. Así es como trabajamos 
              para garantizar tu satisfacción y la calidad de nuestro servicio.
            </p>
             
            {/* --- NUEVO GRID 3x2 --- */}
            <div className={styles.procesoGrid}>

                {/* --- Paso 1 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>01</span>
                  <h3 className={styles.procesoTitulo}>Recepción</h3>
                  <p>Recibimos tu equipo o vehículo y escuchamos atentamente tus necesidades para entender el problema inicial.</p>
                </div>

                {/* --- Paso 2 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>02</span>
                  <h3 className={styles.procesoTitulo}>Diagnóstico</h3>
                  <p>Realizamos un diagnóstico detallado con tecnología de punta para identificar la falla y determinar la solución precisa.</p>
                </div>

                {/* --- Paso 3 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>03</span>
                  <h3 className={styles.procesoTitulo}>Autorización</h3>
                  <p>Te presentamos el diagnóstico y el presupuesto detallado. No realizamos ningún trabajo sin tu autorización explícita.</p>
                </div>

                {/* --- Paso 4 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>04</span>
                  <h3 className={styles.procesoTitulo}>Reparación</h3>
                  <p>Nuestros técnicos especializados realizan la reparación o mantenimiento necesario con refacciones de alta calidad.</p>
                </div>

                {/* --- Paso 5 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>05</span>
                  <h3 className={styles.procesoTitulo}>Entrega</h3>
                  <p>Verificamos la calidad del trabajo y te entregamos tu equipo o vehículo reparado, limpio y listo para su uso.</p>
                </div>

                {/* --- Paso 6 --- */}
                <div className={styles.procesoCard}>
                  <span className={styles.procesoNumero}>06</span>
                  <h3 className={styles.procesoTitulo}>Garantía</h3>
                  <p>Ofrecemos una garantía sólida sobre el trabajo realizado para asegurar tu satisfacción y proteger tu inversión.</p>
                </div>

            </div> {/* Fin de .procesoGrid */}
        </section>
    )
}
 
  
  
  
 