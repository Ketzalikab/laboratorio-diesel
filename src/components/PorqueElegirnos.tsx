import styles from './PorqueElegirnos.module.css'
import Image from 'next/image';

export default function PorqueElegirnos() {
 return (
    <section id="porqueElegirnos" className={styles.porqueElegirnos}>
      <h1>¿Por qué elegir Laboratorio Diesel Vega?</h1>
      
      {/* Mantenemos tu párrafo de introducción, ¡es muy bueno! */}
      <p className={styles.intro}> 
       Nuestro equipo de técnicos especializados recibe capacitaciones constantes...
       Obtuvimos certificaciones de marcas reconocidas como <strong>Stanadyne</strong> y <strong>Alliant Power</strong>.
      </p>

      {/* Reutilizamos la misma estructura de grid 2x2 */}
      <div className={styles.gridContenido}>

        {/* --- Celda 1 (Fila 1, Col 1): Beneficio 1 --- */}
        <div className={styles.beneficiosColumna}>
          <div className={styles.iconoYTexto}>
            <Image 
              src="/diagnostico.png" // Icono de ejemplo
              alt="Diagnóstico Preciso"
              width={40}
              height={40}
              className={styles.iconoEstilo}
            />
            <h2 className={styles.gridTitulo}>Diagnósticos Precisos</h2>
            <p className={styles.beneficioItem}>
              Usamos equipos de vanguardia para encontrar la falla exacta a la primera. Esto te ahorra tiempo y dinero en reparaciones innecesarias.
            </p>
          </div>
        </div>

        {/* --- Celda 2 (Fila 1, Col 2): Beneficio 2 --- */}
        <div className={styles.beneficiosColumna}>
          <div className={styles.iconoYTexto}>
            <Image 
              src="/garantia.png" // Icono de ejemplo
              alt="Garantía de Servicio"
              width={40}
              height={40}
              className={styles.iconoEstilo}
            />
            <h2 className={styles.gridTitulo}>Garantía Total</h2>
            <p className={styles.beneficioItem}>
              Respaldamos cada trabajo. Te ofrecemos una garantía completa en mano de obra y refacciones para tu total tranquilidad.
            </p>
          </div>
        </div>
        
        {/* --- Celda 3 (Fila 2, Col 1): Beneficio 3 --- */}
        <div className={styles.beneficiosColumna}>
          <div className={styles.iconoYTexto}>
            <Image 
              src="/velocidad.png" // Icono de ejemplo
              alt="Rapidez y Eficiencia"
              width={40}
              height={40}
              className={styles.iconoEstilo}
            />
            <h2 className={styles.gridTitulo}>Rapidez y Eficiencia</h2>
            <p className={styles.beneficioItem}>
              Entendemos que tu vehículo es tu herramienta. Optimizamos nuestros procesos para reducir el tiempo de espera y entregarte tu unidad lo antes posible.
            </p>
          </div>
        </div>

        {/* --- Celda 4 (Fila 2, Col 2): Beneficio 4 --- */}
        <div className={styles.beneficiosColumna}>
          <div className={styles.iconoYTexto}>
            <Image 
              src="/transparencia.png" // Icono de ejemplo
              alt="Asesoría Transparente"
              width={40}
              height={40}
              className={styles.iconoEstilo}
            />
            <h2 className={styles.gridTitulo}>Asesoría Transparente</h2>
            <p className={styles.beneficioItem}>
              No solo reparamos la falla. Te explicamos la causa, te mostramos las piezas y te asesoramos sobre el mantenimiento preventivo para evitarla a futuro.
            </p>
          </div>
        </div>

      </div> {/* Fin de styles.gridContenido */}
    </section>
  );
}