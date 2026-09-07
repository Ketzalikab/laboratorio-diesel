import styles from './SobreNosotros.module.css'
import Image from 'next/image'

export default function SobreNosotros () {
       const numeroWhatsApp ='5519084019';
      const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';
    
      const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
      
return (
        <section id="sobreNosotros" className={styles.sobreNosotros}>
            <h1>Sobre Nosotros</h1>
        
            <div className={styles.gridContenido}>

                {/* --- Celda 1 (Fila 1, Col 1): Trayectoria --- */}
                <div className={styles.sobrenosotros}>
                    <div className={styles.iconoYTexto}>
                        <Image 
                            src="/engranaje.png"
                            alt="Sobre Nosotros Icono"
                            width={40}
                            height={40}
                            className={styles.iconoEstilo}
                        />
                        {/* --- TÍTULO AÑADIDO --- */}
                        <h2 className={styles.gridTitulo}>Nuestra Trayectoria</h2>
                        {/* --- TEXTO MODIFICADO (Acortado) --- */}
                        <p> Somos una empresa líder en sistemas de inyección Diesel. Con más de 35 años de experiencia, nos especializamos en la venta, servicio y reparación de estos sistemas. </p>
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
                        <h2 className={styles.gridTitulo}>Personal Calificado</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                            Contamos con personal altamente capacitado y en constante actualización. Nuestra experiencia es comprobada en reparación y mantenimiento de motores.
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
                        <h2 className={styles.gridTitulo}>Tecnología y Calidad</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                            Usamos equipos de última tecnología para diagnósticos precisos. Brindamos soluciones para unidades ligeras y pesadas, asegurando siempre la más alta calidad.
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
                        <h2 className={styles.gridTitulo}>Servicio Integral</h2>
                        {/* --- TEXTO MODIFICADO (Combinado) --- */}
                        <p className={styles.beneficioItem}>
                            Nuestra misión es ofrecer un servicio eficiente y rápido. Damos asesoría especializada, brindando soluciones personalizadas a cada cliente.
                        </p>
                    </div>
                </div>

            </div> {/* Fin de styles.gridContenido */}
           
        </section>
    )
}
