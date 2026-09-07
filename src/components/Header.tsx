'use client'
import Link from 'next/link'
import styles from './Header.module.css'
import Image from 'next/image'
import { useState } from 'react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
  const numeroWhatsApp ='5519084019';
  const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';

  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  }

    return (
        <header className={styles.header}>

            <Link href="/" className={styles.logoContainer}>
            <Image
            src="/Logo.png"
            alt= "Logo de Mi Empresa"
            width ={150}
            height={150}
            priority
            />
            </Link>

            <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
                <div className={styles.menuItems}>
                  <Link href="/" className={styles.logoInMenu} onClick={handleLinkClick}>
                      <Image
                        src="/Logo.png"
                        alt= "Logo de Mi Empresa (Menú)"
                        width ={120} 
                        height={120}
                        priority
                      />
                    </Link>
                <Link href="/#sobreNosotros" onClick={handleLinkClick}>Sobre Nosotros</Link>
                <Link href="/#servicios"onClick={handleLinkClick}>Servicios</Link>
                <Link href="/#porqueElegirnos"onClick={handleLinkClick}>¿Por qué elegirnos?</Link>
               <Link href="/#marcasyrefacciones"onClick={handleLinkClick}>Marcas y Refacciones</Link>
                <Link href="/#contactoyUbicacion"onClick={handleLinkClick}>Contacto y Ubicación</Link>
            
                <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Agenda tu diagnóstico
                </a>
                </div>
            </nav>

            <button 
    className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`} 
    onClick={toggleMenu}
>
    <span className={ styles.bar}></span>
    <span className={ styles.bar}></span>
    <span className={ styles.bar}></span>
</button>
        </header>
    );
}