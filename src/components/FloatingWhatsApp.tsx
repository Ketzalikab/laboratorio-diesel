'use client'
import Link from 'next/link'; // Usaremos <a>, pero Link puede ser útil si cambias de idea
import Image from 'next/image';
import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const numeroWhatsApp ='5518363070'; // Asegúrate que no tenga espacios
  const mensajeWhatsApp = 'Hola, me gustaría más información.'; // Mensaje opcional
  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;

  return (
    // Usamos <a> porque es un enlace externo
    <a 
      href={urlWhatsApp}
      className={styles.floatButton}
      target="_blank" // Abre en nueva pestaña/app
      rel="noopener noreferrer" // Seguridad
      aria-label="Contactar por WhatsApp" // Accesibilidad
    >
      <Image 
        src="/whatsapp-icon.png" // Asegúrate de tener este icono en /public
        alt="WhatsApp Icon"
        width={30} // Ajusta el tamaño del icono
        height={30}
      />
    </a>
  );
}