import React, { useState, useRef, useEffect, useCallback } from 'react';
import ResultCard from '../ResultCard/ResultCard';
import * as tmImage from '@teachablemachine/image';
import styles from './DetectionApp.module.css';

/* ─── SOUND ENGINE (Web Audio API) ─────────────────────── */
const createSoundEngine = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  const ctx = new AudioContext();

  // Rendimiento ALTO 😊 → melodía alegre y energética (3 notas ascendentes)
  const playHigh = () => {
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.13);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.13);
      gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + i * 0.13 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.13 + 0.35);
      osc.start(ctx.currentTime + i * 0.13);
      osc.stop(ctx.currentTime + i * 0.13 + 0.4);
    });
    // Brillo extra
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2); gain2.connect(ctx.destination);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.38);
    gain2.gain.setValueAtTime(0.15, ctx.currentTime + 0.38);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.75);
    osc2.start(ctx.currentTime + 0.38);
    osc2.stop(ctx.currentTime + 0.8);
  };

  // Rendimiento MEDIO 😴 → tono suave y pausado, tipo "alerta blanda"
  const playMedium = () => {
    // Dos notas, leve descenso
    [440, 370].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.28);
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.28);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.28 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.28 + 0.5);
      osc.start(ctx.currentTime + i * 0.28);
      osc.stop(ctx.currentTime + i * 0.28 + 0.55);
    });
    // Vibrato sutil para sensación de "cabeceo"
    const osc3 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain3 = ctx.createGain();
    lfo.connect(lfoGain); lfoGain.connect(osc3.frequency);
    osc3.connect(gain3); gain3.connect(ctx.destination);
    osc3.type = 'sine'; osc3.frequency.value = 300;
    lfo.type = 'sine'; lfo.frequency.value = 4;
    lfoGain.gain.value = 12;
    gain3.gain.setValueAtTime(0.12, ctx.currentTime + 0.65);
    gain3.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.3);
    lfo.start(ctx.currentTime + 0.65);
    osc3.start(ctx.currentTime + 0.65);
    lfo.stop(ctx.currentTime + 1.35);
    osc3.stop(ctx.currentTime + 1.35);
  };

  // Rendimiento BAJO 😵 → alarma urgente, ronquido + pitido de advertencia
  const playLow = () => {
    // Pitido de alarma pulsante
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime + i * 0.22);
      osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + i * 0.22 + 0.18);
      gain.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.2);
      osc.start(ctx.currentTime + i * 0.22);
      osc.stop(ctx.currentTime + i * 0.22 + 0.22);
    }
    // Rumble grave (simula ronquido)
    const noise = ctx.createOscillator();
    const noiseGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    noise.connect(filter); filter.connect(noiseGain); noiseGain.connect(ctx.destination);
    noise.type = 'sawtooth'; noise.frequency.value = 60;
    filter.type = 'lowpass'; filter.frequency.value = 120;
    noiseGain.gain.setValueAtTime(0.25, ctx.currentTime + 0.7);
    noiseGain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.1);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
    // Modulación para efecto de ronquido
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    mod.connect(modGain); modGain.connect(noise.frequency);
    mod.type = 'sine'; mod.frequency.value = 3;
    modGain.gain.value = 20;
    mod.start(ctx.currentTime + 0.7);
    noise.start(ctx.currentTime + 0.7);
    mod.stop(ctx.currentTime + 1.85);
    noise.stop(ctx.currentTime + 1.85);
  };

  return { playHigh, playMedium, playLow, ctx };
};

/* ─── COMPONENT ─────────────────────────────────────────── */
const DetectionApp = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastSoundResult, setLastSoundResult] = useState(null);

  const modeloRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const predictionIntervalRef = useRef(null);
  const soundEngineRef = useRef(null);
  const soundCooldownRef = useRef(false);

  // Inicializar audio engine al primer clic del usuario
  const ensureAudioCtx = useCallback(() => {
    if (!soundEngineRef.current) {
      soundEngineRef.current = createSoundEngine();
    } else if (soundEngineRef.current.ctx.state === 'suspended') {
      soundEngineRef.current.ctx.resume();
    }
  }, []);

  const playSound = useCallback((resultState) => {
    if (!soundEnabled || soundCooldownRef.current) return;
    ensureAudioCtx();
    const engine = soundEngineRef.current;
    if (!engine) return;

    soundCooldownRef.current = true;
    setTimeout(() => { soundCooldownRef.current = false; }, 4000); // cooldown 4s

    if (resultState === 'high') engine.playHigh();
    else if (resultState === 'low') engine.playMedium();
    else if (resultState === 'fatigue') engine.playLow();
  }, [soundEnabled, ensureAudioCtx]);

  const cargarModeloTeachableMachine = async () => {
    try {
      const modelo = await tmImage.load('/modelo/model.json', '/modelo/metadata.json');
      modeloRef.current = modelo;
      return modelo;
    } catch (error) {
      console.error('Error al cargar el modelo:', error);
      alert('Error al cargar el modelo de IA.');
      return null;
    }
  };

  const mapearClase = (className) => {
    const lower = className.toLowerCase();
    if (lower.includes('alto')) return 'alto';
    if (lower.includes('medio')) return 'medio';
    if (lower.includes('bajo')) return 'bajo';
    return 'esperando';
  };

  const realizarPrediccion = useCallback(async (videoElement) => {
    if (!modeloRef.current || !videoElement || videoElement.readyState < 2) return;
    try {
      const predicciones = await modeloRef.current.predict(videoElement);
      const ganadora = predicciones.reduce((a, b) => a.probability > b.probability ? a : b);
      if (ganadora.probability > 0.6) {
        const estado = mapearClase(ganadora.className);
        const classMap = { 'alto': 'high', 'medio': 'low', 'bajo': 'fatigue' };
        const resultState = classMap[estado] || estado;

        setProgress(Math.round(ganadora.probability * 100));
        setResult(resultState);
        setIsAnalyzing(false);

        // Reproducir sonido solo cuando cambia el estado
        setLastSoundResult(prev => {
          if (prev !== resultState) {
            playSound(resultState);
            return resultState;
          }
          return prev;
        });
      }
    } catch (error) {
      console.error('Error en predicción:', error);
    }
  }, [playSound]);

  const startCamera = async () => {
    ensureAudioCtx();
    try {
      if (!modeloRef.current) {
        const loaded = await cargarModeloTeachableMachine();
        if (!loaded) return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setIsCameraActive(true);
      setIsAnalyzing(true);
      setResult(null);
      setProgress(0);
      setLastSoundResult(null);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => videoRef.current.play();
        videoRef.current.onplaying = () => {
          if (!predictionIntervalRef.current) {
            predictionIntervalRef.current = setInterval(() => {
              realizarPrediccion(videoRef.current);
            }, 1200);
          }
        };
      }
    } catch (error) {
      alert('No se pudo acceder a la cámara.');
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    if (predictionIntervalRef.current) {
      clearInterval(predictionIntervalRef.current);
      predictionIntervalRef.current = null;
    }
    setIsCameraActive(false);
    setIsAnalyzing(false);
    setResult(null);
    setProgress(0);
    setLastSoundResult(null);
  };

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    if (predictionIntervalRef.current) clearInterval(predictionIntervalRef.current);
  }, []);

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const ringColor = result === 'fatigue' ? '#dc2626' : result === 'low' ? '#fbbf24' : '#00ff88';

  const soundConfig = {
    high:    { emoji: '🎵', label: 'Melodía de alerta positiva', color: '#00ff88' },
    low:     { emoji: '💤', label: 'Tono de advertencia suave',  color: '#fbbf24' },
    fatigue: { emoji: '🚨', label: 'Alarma + efecto ronquido',   color: '#dc2626' },
  };

  return (
    <section id="detection" className={styles.detectionApp}>
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.pageHeader}>
          <span className={styles.badge}>IA en tiempo real</span>
          <h2 className={styles.pageTitle}>Detector de Rendimiento</h2>
          <p className={styles.pageSubtitle}>
            Activa tu cámara y la IA analizará tu nivel de sueño al instante.
          </p>
        </div>

        <div className={styles.grid}>
          {/* ── Columna izquierda ── */}
          <div className={styles.leftPanel}>

            {/* Estado de cámara */}
            <div className={styles.panelCard}>
              <h3 className={styles.cardTitle}>Estado del sistema</h3>
              <div className={styles.statusRow}>
                <div className={`${styles.dot} ${isCameraActive ? styles.dotOn : styles.dotOff}`} />
                <span className={styles.statusText}>
                  {isCameraActive ? 'Cámara activa' : 'Cámara inactiva'}
                </span>
              </div>
              <div className={styles.statusRow}>
                <div className={`${styles.dot} ${modeloRef.current ? styles.dotOn : styles.dotOff}`} />
                <span className={styles.statusText}>
                  {isCameraActive && modeloRef.current ? 'Modelo cargado' : 'Esperando modelo'}
                </span>
              </div>
              <div className={styles.statusRow}>
                <div className={`${styles.dot} ${soundEnabled ? styles.dotSound : styles.dotOff}`} />
                <span className={styles.statusText}>
                  Sonido {soundEnabled ? 'activado' : 'silenciado'}
                </span>
              </div>
            </div>

            {/* Control de sonido */}
            <div className={styles.panelCard}>
              <h3 className={styles.cardTitle}>🔊 Control de sonido</h3>
              <button
                onClick={() => { ensureAudioCtx(); setSoundEnabled(p => !p); }}
                className={`${styles.soundToggle} ${soundEnabled ? styles.soundOn : styles.soundOff}`}
              >
                {soundEnabled ? '🔊 Sonido ON' : '🔇 Sonido OFF'}
              </button>
              <div className={styles.soundGuide}>
                {Object.entries(soundConfig).map(([key, cfg]) => (
                  <div key={key} className={styles.soundRow}>
                    <span className={styles.soundEmoji}>{cfg.emoji}</span>
                    <div>
                      <span className={styles.soundState} style={{ color: cfg.color }}>
                        {key === 'high' ? 'Alto' : key === 'low' ? 'Medio' : 'Bajo'}
                      </span>
                      <span className={styles.soundDesc}>{cfg.label}</span>
                    </div>
                    <button
                      className={styles.previewBtn}
                      onClick={() => { ensureAudioCtx(); playSound(key); }}
                      title="Probar sonido"
                    >▶</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Botón cámara */}
            <button
              onClick={isCameraActive ? stopCamera : startCamera}
              className={`${styles.cameraButton} ${isCameraActive ? styles.camOff : styles.camOn}`}
            >
              {isCameraActive ? '📴 Detener cámara' : '📷 Activar cámara'}
            </button>
          </div>

          {/* ── Columna central ── */}
          <div className={styles.centerPanel}>
            <div className={`${styles.videoWrap} ${isCameraActive ? styles.videoActive : ''}`}>
              <video
                ref={videoRef}
                className={styles.video}
                autoPlay playsInline muted
              />
              {!isCameraActive && (
                <div className={styles.videoPlaceholder}>
                  <span className={styles.placeholderIcon}>📷</span>
                  <span className={styles.placeholderText}>Activa la cámara para comenzar</span>
                </div>
              )}
              {isCameraActive && isAnalyzing && (
                <div className={styles.scanLine} />
              )}
            </div>
            <div className={styles.modelStatus}>
              {isCameraActive && modeloRef.current
                ? '🧠 Analizando en tiempo real…'
                : isCameraActive
                ? '⏳ Cargando modelo…'
                : '⚡ Listo para analizar'}
            </div>
          </div>

          {/* ── Columna derecha ── */}
          <div className={styles.rightPanel}>
            <h3 className={styles.cardTitle}>
              {isAnalyzing ? '🧠 Analizando…' : '🧠 Resultado'}
            </h3>

            {/* Anillo de confianza */}
            <div className={styles.ringWrap}>
              <svg width="130" height="130" className={styles.ring}>
                <circle cx="65" cy="65" r="50" fill="none" stroke="#1e1e30" strokeWidth="10" />
                <circle
                  cx="65" cy="65" r="50" fill="none"
                  stroke={ringColor}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={2 * Math.PI * 50 - (progress / 100) * 2 * Math.PI * 50}
                  transform="rotate(-90 65 65)"
                  style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.4s ease', filter: `drop-shadow(0 0 8px ${ringColor})` }}
                />
              </svg>
              <div className={styles.ringText} style={{ color: ringColor }}>
                <span className={styles.ringPct}>{progress}%</span>
                <span className={styles.ringLabel}>confianza</span>
              </div>
            </div>

            {/* Barra lineal */}
            <div className={styles.barWrap}>
              <div className={styles.barBg}>
                <div
                  className={styles.barFill}
                  style={{
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${ringColor}88, ${ringColor})`,
                    boxShadow: `0 0 10px ${ringColor}66`,
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
              <span className={styles.barLabel}>Nivel de confianza IA</span>
            </div>

            {/* Resultado */}
            <ResultCard result={result} />

            {/* Indicador sonido activo */}
            {result && soundEnabled && (
              <div className={styles.soundActive} style={{ borderColor: ringColor + '44', color: ringColor }}>
                {soundConfig[result]?.emoji} {soundConfig[result]?.label}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetectionApp;
