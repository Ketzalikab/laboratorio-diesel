import styles from './MarcasyRefacciones.module.css'
import Image from 'next/image';


export default function MarcasyRefacciones() {
    return (
        <section id="marcasyrefacciones" className={styles.marcasyrefacciones}>
        <h1>Marcas y Refacciones</h1>
        <div className={styles.gridContainer}>
            <div className={styles.scrollContent}>
        <div className={styles.containerRefacciones}>
            
            <Image
            src ="/Cummins.png"
            alt=" Cummins "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Bosch.png"
            alt=" Bosch "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Dipaco.png"
            alt=" Dipaco "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Cat.png"
            alt=" Cat "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/MercedesB.png"
            alt=" Mercedes Benz"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Navistar.png"
            alt=" Navistar "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/DelcoRemy.png"
            alt=" Delco Remy"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Delphi.png"
            alt=" Delphi "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/AlliantPower.png"
            alt=" Alliant Power"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Perkins.png"
            alt=" Perkings"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Continental.png"
            alt=" Continental"
            width={125}
            height={125}
            />
            </div>
            {/*Se repiten elementos */}
              <div className={styles.containerRefacciones}>
             <Image
            src ="/Cummins.png"
            alt=" Cummins "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Bosch.png"
            alt=" Bosch "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Dipaco.png"
            alt=" Dipaco "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Cat.png"
            alt=" Cat "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/MercedesB.png"
            alt=" Mercedes Benz"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Navistar.png"
            alt=" Navistar "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/DelcoRemy.png"
            alt=" Delco Remy"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Delphi.png"
            alt=" Delphi "
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/AlliantPower.png"
            alt=" Alliant Power"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Perkins.png"
            alt=" Perkings"
            width={125}
            height={125}
            />
        </div>
         <div className={styles.containerRefacciones}>
            <Image
            src ="/Continental.png"
            alt=" Continental"
            width={125}
            height={125}
            />
            </div>
        </div>
        </div>
    
        </section>
    );
}