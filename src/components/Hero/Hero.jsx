import React from 'react';
import styles from './Hero.module.css';
import durmiendo from '../../assets/durmiendo.png';

const Hero = ({ setView }) => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Monitorea tu sueño,
            <br />
            <span className={styles.titleGradient}>mejora tu día</span>
          </h1>
          <p className={styles.description}>
            SleepSense utiliza Inteligencia Artificial para detectar tu nivel de sueño en tiempo
            real a través de tu cámara web. Conoce si estás descansado, con sueño o en fatiga elevada.
          </p>
          <div className={styles.buttons}>
            <button onClick={() => setView('detector')} className={styles.primaryButton}>
              📷 Probar ahora
            </button>
            <button onClick={() => setView('dashboard')} className={styles.secondaryButton}>
              📊 Ver análisis de datos
            </button>
          </div>
        </div>
        <div className={styles.decorativeCard}>
          <img src={durmiendo} alt="Persona durmiendo" className={styles.heroImage} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
