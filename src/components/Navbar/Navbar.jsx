import React from 'react';
import styles from './Navbar.module.css';

const Navbar = ({ view, setView }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <button className={styles.logo} onClick={() => setView('home')}>
          <span className={styles.logoEmoji}>🌙</span>
          <span className={styles.logoText}>SleepSense</span>
        </button>
        <ul className={styles.navLinks}>
          <li>
            <button
              onClick={() => setView('home')}
              className={`${styles.navLink} ${view === 'home' ? styles.active : ''}`}
            >
              Inicio
            </button>
          </li>
          <li>
            <button
              onClick={() => setView('dashboard')}
              className={`${styles.navLink} ${view === 'dashboard' ? styles.active : ''}`}
            >
              Análisis
            </button>
          </li>
          <li>
            <button
              onClick={() => setView('detector')}
              className={`${styles.navLinkCta} ${view === 'detector' ? styles.ctaActive : ''}`}
            >
              📷 Detector
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
