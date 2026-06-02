import React from 'react';
import styles from './Features.module.css';

const Features = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Detección en tiempo real',
      description: 'Analiza tu expresión facial al instante'
    },
    {
      icon: '🤖',
      title: 'Resultados inteligentes',
      description: 'Clasificación: Alto, Bajo o Fatiga'
    },
    {
      icon: '🔒',
      title: 'Privacidad primero',
      description: 'Todo el procesamiento ocurre en tu dispositivo'
    },
    {
      icon: '⚡',
      title: 'Fácil de usar',
      description: 'Interfaz simple, rápida e intuitiva'
    }
  ];

  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
