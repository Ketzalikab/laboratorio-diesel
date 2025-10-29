import Link from 'next/link'
import styles from './Footer.module.css'
import Image from 'next/image'

export default function Footer() {
  const numeroWhatsApp ='5519084019';
  const mensajeWhatsApp = 'Hola, quiero agendar mi diagnóstico.';

  const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;

    return (
        <footer className={styles.footer}>
            <div className={styles.banerInfo}>
               <div className={styles.banerTexto}>
                <p><strong>¿Necesita más información?</strong></p>
                <p>Escríbenos tu consulta y nuestro especialista te responderá.</p>
                 </div>

                 <a
                href={urlWhatsApp}
                className={styles.whatsappButton}
                target="_blank"
                rel="noopener noreferrer"

                >
                    Contacto
                </a>
            
            </div>
            <div className={styles.footerContent}>
            <div className={styles.logoContainerFooter}>
            <Link href= "/">
            <Image 
            src="/Logo.png"
            alt="Logo de Mi Empresa"
            width={170}
            height={170}
            priority
            />
            </Link>
            </div>

            <div className={styles.eslogan}>
                <p >&quot;Los Problemas de su unidad no son suyos, son nuestros&quot;</p>
            </div>
        

            <div className={styles.contacto}>
                <h1> Conéctate con nosotros</h1>
            
            <div className={styles.redes}>
                <a href="https://www.facebook.com/labdieselvega" target="_blank">
                <Image 
                src="/facebook.png"
                alt="Facebook"
                width={30}
                height={30}
                />
                </a>
                  <a href="https://www.facebook.com/labdieselvega" target="_blank">
                <Image 
                src="/instagram.png"
                alt="Instagram"
                width={30}
                height={30}
                />
                </a>

                   <a href={urlWhatsApp} target="_blank">
                <Image 
                src="/whatsapp.png"
                alt="whatsApp"
                width={30}
                height={30}
                />
                </a>
                </div>
             </div>
             </div>
        </footer>
    );
}