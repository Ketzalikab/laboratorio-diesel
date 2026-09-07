 import Image from "next/image"
 import styles from "./Mecanica.module.css"
 
 
 export default function Inyectores() {
    return (
        <section>
     <div className={styles.gridContenido}>

  {/* --- Celda 1 (Fila 1, Col 1): Trayectoria --- */}
                <div className={styles.beneficiosColumna}>
                    <div className={styles.iconoYTexto}>
                        <Image 
                            src="/engranaje.png"
                            alt="Sobre Nosotros Icono"
                            width={40}
                            height={40}
                            className={styles.iconoEstilo}
                        />
                        {/* --- TÍTULO AÑADIDO --- */}
                        <h2 className={styles.gridTitulo}>Reparación y calibración de inyectores:</h2>
                        {/* --- TEXTO MODIFICADO (Acortado) --- */}
                        <p className={styles.beneficioItem}> Aseguramos que los inyectores estén funcionando de manera óptima.</p>
                    </div>
                </div>

                {/* --- Celda 2 (Fila 1, Col 2): Personal --- */}
                <div className={styles.beneficiosColumna}>
                    <div className={styles.iconoYTexto}>
                        <Image 
                            src="/experiencia.png"
                            alt="Experiencia Icono"
                            width={30}
                            height={30}
                            className={styles.iconoEstilo}
                        />
                        {/* --- TÍTULO AÑADIDO --- */}
                        <h2 className={styles.gridTitulo}>Reparación y calibración de bombas:</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                           Reparamos y calibramos bombas de inyección para asegurar un rendimiento eficiente.
                        </p>
                    </div>
                </div>
                
                {/* --- Celda 3 (Fila 2, Col 1): Tecnología --- */}
                <div className={styles.beneficiosColumna}>
                    <div className={styles.iconoYTexto}>
                        <Image 
                            src="/tecnologia.png"
                            alt="Tecnología Icono"
                            width={30}
                            height={30}
                            className={styles.iconoEstilo}
                        />
                        {/* --- TÍTULO AÑADIDO --- */}
                        <h2 className={styles.gridTitulo}>Reparación y calibración de actuadores:</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                          Ajustamos y reparamos actuadores para garantizar un funcionamiento preciso.
                        </p>
                    </div>
                </div>

                {/* --- Celda 4 (Fila 2, Col 2): Servicio --- */}
                <div className={styles.beneficiosColumna}>
                    <div className={styles.iconoYTexto}>
                        <Image 
                            src="/rapidez.png"
                            alt="Rapidez Icono"
                            width={30}
                            height={30}
                            className={styles.iconoEstilo}
                        />
                        {/* --- TÍTULO AÑADIDO --- */}
                        <h2 className={styles.gridTitulo}>Servicios mecánicos</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                            Ofrecemos servicios de reparación y mantenimiento mecánico para vehículos y equipos Diesel
                        </p>
                    </div>
                </div>

            </div> 
            </section>
    )
}





          