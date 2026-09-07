 import Image from "next/image"
 import styles from "./Mecanica.module.css"
 
 
 export default function Mecanica () {
   return (
        <section id="tallerMecanico" className={styles.mecanica}>
            
            {/* --- TÍTULO Y PÁRRAFO AÑADIDOS --- */}
            <h1>Taller Mecánico</h1>
            <p className={styles.intro}> 
              Ofrecemos soluciones integrales para el mantenimiento y reparación de motores diésel, 
              combinando experiencia manual con la más alta tecnología de diagnóstico.
            </p>

            {/* --- APLICAMOS EL GRID 2x2 --- */}
            <div className={styles.gridContenido}>

                {/* --- Celda 1 (Fila 1, Col 1): Servicio Especializado --- */}
                <div className={styles.beneficiosColumna}>
                  <div className={styles.iconoYTexto}>
                    <Image 
                      src="/llave-inglesa.png" // Icono de ejemplo
                      alt="Servicio Mecánico"
                      width={40}
                      height={40}
                      className={styles.iconoEstilo}
                    />
                    <h2 className={styles.gridTitulo}>Servicio Especializado</h2>
                    <p className={styles.beneficioItem}>
                      Realizamos la reparación y mantenimiento general de motores diésel, 
                      desde ajustes menores hasta reparaciones mayores.
                    </p>
                  </div>
                </div>

                {/* --- Celda 2 (Fila 1, Col 2): Diagnóstico --- */}
                <div className={styles.beneficiosColumna}>
                  <div className={styles.iconoYTexto}>
                    <Image 
                      src="/vigilancia.png" // Icono de ejemplo
                      alt="Diagnóstico por Computadora"
                      width={40}
                      height={40}
                      className={styles.iconoEstilo}
                    />
                    <h2 className={styles.gridTitulo}>Monitoreo por Computadora</h2>
                    <p className={styles.beneficioItem}>
                      Contamos con diagnóstico avanzado mediante tecnología especializada 
                      para detectar fallas de forma precisa y rápida.
                    </p>
                  </div>
                </div>
                
                {/* --- Celda 3 (Fila 2, Col 1): Equipos de Vanguardia --- */}
                <div className={styles.beneficiosColumna}>
                  <div className={styles.iconoYTexto}>
                    <Image 
                      src="/equipo.png" // Icono de ejemplo
                      alt="Equipos de Vanguardia"
                      width={40}
                      height={40}
                      className={styles.iconoEstilo}
                    />
                    <h2 className={styles.gridTitulo}>Equipos de Vanguardia</h2>
                    <p className={styles.beneficioItem}>
                      Utilizamos equipos con tecnología de punta, diseñados específicamente 
                      para el sistema de inyección Diesel, garantizando precisión.
                    </p>
                  </div>
                </div>

                {/* --- Celda 4 (Fila 2, Col 2): Equipos Originales --- */}
                <div className={styles.beneficiosColumna}>
                  <div className={styles.iconoYTexto}>
                    <Image 
                      src="/autenticidad.png" // Icono de ejemplo
                      alt="Equipos Originales"
                      width={40}
                      height={40}
                      className={styles.iconoEstilo}
                    />
                    <h2 className={styles.gridTitulo}>Equipos Originales</h2>
                    <p className={styles.beneficioItem}>
                      Nuestros equipos son auténticos y autorizados por los fabricantes, 
                      asegurando la calidad y validez de cada diagnóstico y reparación.
                    </p>
                  </div>
                </div>

            </div> {/* Fin de styles.gridContenido */}
        </section>
    )
 }