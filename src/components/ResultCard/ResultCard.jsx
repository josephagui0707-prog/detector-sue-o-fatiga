import React from 'react';
import styles from './ResultCard.module.css';

const ResultCard = ({ result }) => {
  const getResultConfig = () => {
    switch (result) {
      case 'high':
        return {
          emoji: '😊',
          title: 'Rendimiento ALTO',
          message: '¡Excelente! Estás descansado y en óptimas condiciones para rendir.',
          advice: 'Mantén tu rutina de sueño para seguir así de bien.',
          className: styles.high
        };
      case 'low':
        return {
          emoji: '😴',
          title: 'Rendimiento MEDIO',
          message: 'Estás algo cansado. Tu rendimiento puede verse afectado.',
          advice: 'Una siesta de 20 minutos puede ayudarte a recuperarte.',
          className: styles.low
        };
      case 'fatigue':
        return {
          emoji: '😵',
          title: 'Rendimiento BAJO',
          message: 'Nivel de fatiga elevado. Tu rendimiento está comprometido.',
          advice: 'Detén actividades importantes y descansa lo antes posible.',
          className: styles.fatigue
        };
      default:
        return {
          emoji: '🎯',
          title: 'Esperando análisis',
          message: 'Activa la cámara para comenzar el análisis',
          advice: '',
          className: styles.waiting
        };
    }
  };

  const config = getResultConfig();

  return (
    <div className={`${styles.resultCard} ${config.className}`}>
      <div className={styles.resultEmoji}>{config.emoji}</div>
      <h3 className={styles.resultTitle}>{config.title}</h3>
      <p className={styles.resultMessage}>{config.message}</p>
      {config.advice && (
        <div className={styles.resultAdvice}>
          <span className={styles.adviceIcon}>💡</span>
          <span>{config.advice}</span>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
