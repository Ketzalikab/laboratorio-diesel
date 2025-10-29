'use client';

import styles from './Carrusel.module.css';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';


import 'swiper/css';
import 'swiper/css/navigation';


const resenasImages = [
  '/resena1.png',
  '/resena2.png',
  '/resena3.png',
  '/resena4.png',
  '/resena5.png',
  '/resena6.png',
  '/resena7.png',
  '/resena8.png',
];
export default function Carrusel() {
   return (
      
    <section id="carrusel"  className={styles.resenasSection}>
      <h2>Lo que dicen nuestros clientes</h2>
      
      

      <div className={styles.carouselContainer}>
        <Swiper
          modules={[Navigation]}
          navigation={true}
          loop={true}
          spaceBetween={30}
     
          breakpoints={{
          
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
        
          {resenasImages.map((src, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <Image 
                src={src}
                alt={`Reseña de Google ${index + 1}`}
                width={400} 
                height={250} 
                style={{ objectFit: 'contain' }} 
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}