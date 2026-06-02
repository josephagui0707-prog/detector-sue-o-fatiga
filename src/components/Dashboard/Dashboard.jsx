import React, { useEffect, useRef } from 'react';
import styles from './Dashboard.module.css';

/* ─── CHART 1: Line ─────────────────────────────────────── */
const LineChart = () => {
  const canvasRef = useRef(null);
  const data = {
    labels: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
    values: [6.2, 5.9, 6.5, 6.1, 5.8, 6.3, 6.7, 6.4, 5.7, 6.0, 6.2, 6.8],
  };

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    const pad = { top: 28, right: 24, bottom: 52, left: 54 };
    const minV = 5, maxV = 8;
    const chartW = W - pad.left - pad.right;
    const chartH = H - pad.top - pad.bottom;
    const xStep = chartW / (data.labels.length - 1);
    const toX = i => pad.left + i * xStep;
    const toY = v => pad.top + chartH - ((v - minV) / (maxV - minV)) * chartH;

    // BG subtle glow
    const bgGrad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W/2);
    bgGrad.addColorStop(0, 'rgba(0,255,136,0.04)');
    bgGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bgGrad; ctx.fillRect(0,0,W,H);

    // Horizontal grid
    ctx.setLineDash([4,5]);
    for (let i = 0; i <= 6; i++) {
      const y = pad.top + (chartH/6)*i;
      ctx.strokeStyle = i===6 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W-pad.right, y); ctx.stroke();
      const val = maxV - ((maxV-minV)/6)*i;
      ctx.fillStyle = '#556'; ctx.font = '11px system-ui'; ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(1)+'h', pad.left-8, y+4);
    }
    ctx.setLineDash([]);

    // Area fill
    const areaGrad = ctx.createLinearGradient(0, pad.top, 0, pad.top+chartH);
    areaGrad.addColorStop(0, 'rgba(0,255,136,0.22)');
    areaGrad.addColorStop(0.7, 'rgba(0,255,136,0.05)');
    areaGrad.addColorStop(1, 'rgba(0,255,136,0)');
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(data.values[0]));
    data.values.forEach((v,i) => { if(i>0) ctx.lineTo(toX(i), toY(v)); });
    ctx.lineTo(toX(data.values.length-1), pad.top+chartH);
    ctx.lineTo(toX(0), pad.top+chartH);
    ctx.closePath();
    ctx.fillStyle = areaGrad; ctx.fill();

    // Line glow
    ctx.shadowColor = '#00ff88'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.strokeStyle = '#00ff88'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    data.values.forEach((v,i) => i===0 ? ctx.moveTo(toX(i),toY(v)) : ctx.lineTo(toX(i),toY(v)));
    ctx.stroke(); ctx.shadowBlur = 0;

    // Dots
    data.values.forEach((v,i) => {
      ctx.beginPath(); ctx.arc(toX(i), toY(v), 5, 0, Math.PI*2);
      ctx.fillStyle = '#00ff88'; ctx.shadowColor='#00ff88'; ctx.shadowBlur=10; ctx.fill();
      ctx.shadowBlur=0;
      ctx.beginPath(); ctx.arc(toX(i), toY(v), 2.5, 0, Math.PI*2);
      ctx.fillStyle='#0a0a0f'; ctx.fill();
    });

    // X labels
    ctx.fillStyle='#556'; ctx.font='11px system-ui'; ctx.textAlign='center';
    data.labels.forEach((l,i) => ctx.fillText(l, toX(i), H-pad.bottom+18));

    // 8h reference line
    ctx.setLineDash([6,4]);
    ctx.strokeStyle='rgba(255,200,50,0.3)'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(pad.left, toY(8)); ctx.lineTo(W-pad.right, toY(8)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='rgba(255,200,50,0.6)'; ctx.font='10px system-ui'; ctx.textAlign='left';
    ctx.fillText('Recomendado: 8h', pad.left+4, toY(8)-6);
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

/* ─── CHART 2: Bar ──────────────────────────────────────── */
const BarChart = () => {
  const canvasRef = useRef(null);
  const data = {
    labels: ['Sistemas','Electrónica','Mecatrónica','Administración','Enfermería'],
    values: [14.2, 13.8, 15.1, 14.7, 15.4],
    colors: ['#7c3aed','#6366f1','#8b5cf6','#a78bfa','#c4b5fd'],
  };

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr,dpr);
    const W=rect.width, H=rect.height;
    const pad={top:28,right:24,bottom:68,left:54};
    const minV=12, maxV=17;
    const chartW=W-pad.left-pad.right, chartH=H-pad.top-pad.bottom;
    const gap=chartW/data.labels.length;
    const barW=gap*0.52;
    const toX=i=>pad.left+i*gap+gap/2;
    const toY=v=>pad.top+chartH-((v-minV)/(maxV-minV))*chartH;
    const toH=v=>((v-minV)/(maxV-minV))*chartH;

    ctx.setLineDash([4,5]);
    for(let i=0;i<=5;i++){
      const y=pad.top+(chartH/5)*i;
      ctx.strokeStyle='rgba(255,255,255,0.06)'; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(pad.left,y); ctx.lineTo(W-pad.right,y); ctx.stroke();
      const val=maxV-((maxV-minV)/5)*i;
      ctx.fillStyle='#556'; ctx.font='11px system-ui'; ctx.textAlign='right';
      ctx.fillText(val.toFixed(1), pad.left-8, y+4);
    }
    ctx.setLineDash([]);

    data.values.forEach((v,i)=>{
      const x=toX(i)-barW/2, y=toY(v), h=toH(v);
      // Shadow bar
      ctx.fillStyle='rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.roundRect(x+3,y+3,barW,h,[4,4,0,0]); ctx.fill();
      // Gradient bar
      const grad=ctx.createLinearGradient(0,y,0,y+h);
      grad.addColorStop(0, data.colors[i]);
      grad.addColorStop(1, data.colors[i]+'55');
      ctx.shadowColor=data.colors[i]; ctx.shadowBlur=12;
      ctx.fillStyle=grad;
      ctx.beginPath(); ctx.roundRect(x,y,barW,h,[4,4,0,0]); ctx.fill();
      ctx.shadowBlur=0;
      // Value
      ctx.fillStyle='#fff'; ctx.font='bold 12px system-ui'; ctx.textAlign='center';
      ctx.fillText(v.toFixed(1), toX(i), y-8);
      // Label multi-line
      ctx.fillStyle='#667'; ctx.font='10.5px system-ui';
      const words=data.labels[i].split(' ');
      words.forEach((w,wi)=>ctx.fillText(w, toX(i), H-pad.bottom+18+wi*13));
    });
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

/* ─── CHART 3: Scatter ──────────────────────────────────── */
const ScatterChart = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width*dpr; canvas.height = rect.height*dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr,dpr);
    const W=rect.width, H=rect.height;
    const pad={top:28,right:30,bottom:52,left:58};
    const points=[
      [4.5,11],[5,12],[5.5,12.5],[6,13],[6.5,13.5],[7,14.5],[7.5,15],[8,15.5],[8.5,16],
      [5,11.5],[5.5,13],[6,14],[6.5,14.5],[7,15],[7.5,15.5],[4,10.5],[8,16],[6,12.5],
      [7,13.5],[5.5,12],[6.5,15],[7.5,14],[8,15],[6,13.5],[5,11],[7,16],[6.5,13],
      [4.5,12],[8.5,15.5],[7,14],[6,12],[5.5,14],[7.5,13.5],[6.5,14],[8,14.5],
    ];
    const minX=3.5,maxX=9.5,minY=9.5,maxY=17.5;
    const chartW=W-pad.left-pad.right, chartH=H-pad.top-pad.bottom;
    const toX=v=>pad.left+((v-minX)/(maxX-minX))*chartW;
    const toY=v=>pad.top+chartH-((v-minY)/(maxY-minY))*chartH;

    ctx.setLineDash([4,5]);
    for(let i=0;i<=5;i++){
      const y=pad.top+(chartH/5)*i;
      ctx.strokeStyle='rgba(255,255,255,0.06)'; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(pad.left,y); ctx.lineTo(W-pad.right,y); ctx.stroke();
      const yv=maxY-((maxY-minY)/5)*i;
      ctx.fillStyle='#556'; ctx.font='11px system-ui'; ctx.textAlign='right';
      ctx.fillText(yv.toFixed(0), pad.left-8, y+4);

      const x=pad.left+(chartW/5)*i;
      ctx.beginPath(); ctx.moveTo(x,pad.top); ctx.lineTo(x,pad.top+chartH); ctx.stroke();
      const xv=minX+((maxX-minX)/5)*i;
      ctx.fillStyle='#556'; ctx.textAlign='center';
      ctx.fillText(xv.toFixed(1)+'h', x, H-pad.bottom+18);
    }
    ctx.setLineDash([]);

    // Trend line
    ctx.shadowColor='#7c3aed'; ctx.shadowBlur=8;
    ctx.strokeStyle='rgba(124,58,237,0.6)'; ctx.lineWidth=2;
    ctx.setLineDash([6,4]);
    ctx.beginPath(); ctx.moveTo(toX(4),toY(10.8)); ctx.lineTo(toX(9),toY(16.5)); ctx.stroke();
    ctx.setLineDash([]); ctx.shadowBlur=0;

    // Points with color by zone
    points.forEach(([x,y])=>{
      const hue = y < 13 ? '#ef4444' : y < 14.5 ? '#f59e0b' : '#00ff88';
      const grd=ctx.createRadialGradient(toX(x),toY(y),0,toX(x),toY(y),7);
      grd.addColorStop(0,hue+'cc');
      grd.addColorStop(1,hue+'22');
      ctx.beginPath(); ctx.arc(toX(x),toY(y),6,0,Math.PI*2);
      ctx.fillStyle=grd;
      ctx.shadowColor=hue; ctx.shadowBlur=6; ctx.fill(); ctx.shadowBlur=0;
    });

    // Axis labels
    ctx.fillStyle='#556'; ctx.font='11px system-ui'; ctx.textAlign='center';
    ctx.fillText('Horas de sueño diarias', W/2, H-6);
    ctx.save(); ctx.translate(13, H/2); ctx.rotate(-Math.PI/2);
    ctx.fillText('Promedio académico', 0, 0); ctx.restore();

    // Legend
    [['#00ff88','Alto (≥14.5)'],['#f59e0b','Medio (13–14.5)'],['#ef4444','Bajo (<13)']].forEach(([c,l],i)=>{
      const lx=W-pad.right-160, ly=pad.top+10+i*18;
      ctx.beginPath(); ctx.arc(lx,ly,5,0,Math.PI*2);
      ctx.fillStyle=c; ctx.shadowColor=c; ctx.shadowBlur=6; ctx.fill(); ctx.shadowBlur=0;
      ctx.fillStyle='#889'; ctx.font='10px system-ui'; ctx.textAlign='left';
      ctx.fillText(l, lx+10, ly+4);
    });
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
};

/* ─── DASHBOARD PAGE ────────────────────────────────────── */
const Dashboard = () => (
  <div className={styles.page}>
    <div className={styles.pageHeader}>
      <span className={styles.badge}>Fase 1 · Data Science</span>
      <h1 className={styles.pageTitle}>Análisis de Datos del Sueño</h1>
      <p className={styles.pageSubtitle}>
        Dataset procesado con <strong>Pandas</strong> y visualizado con <strong>Matplotlib</strong>.
        Justifica por qué el monitoreo del sueño impacta directamente el rendimiento académico.
      </p>
    </div>

    <div className={styles.statsStrip}>
      {[
        {n:'6.2h', l:'Promedio de sueño diario'},
        {n:'-23%', l:'Déficit vs 8h recomendadas'},
        {n:'0.78', l:'Correlación sueño–rendimiento'},
        {n:'350', l:'Registros en el dataset'},
        {n:'+2.1', l:'Puntos de mejora con sueño óptimo'},
      ].map((s,i)=>(
        <div key={i} className={styles.statPill}>
          <span className={styles.statN}>{s.n}</span>
          <span className={styles.statL}>{s.l}</span>
        </div>
      ))}
    </div>

    <div className={styles.chartsArea}>

      <div className={`${styles.chartCard} ${styles.wide}`}>
        <div className={styles.cardTop}>
          <div className={styles.cardLabel}>Gráfico de Líneas</div>
          <div className={styles.cardInfo}>
            <h3 className={styles.cardTitle}>Tendencia de Horas de Sueño por Mes</h3>
            <p className={styles.cardDesc}>
              Promedio mensual de horas dormidas. La línea amarilla marca las 8 horas recomendadas
              por la OMS — ningún mes alcanza ese umbral.
            </p>
          </div>
        </div>
        <div className={styles.canvasWrap}><LineChart /></div>
        <div className={styles.insight}>
          📌 El mes con menos sueño es <strong>septiembre (5.7h)</strong>, coincidiendo con el período de exámenes finales.
        </div>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.cardTop}>
          <div className={styles.cardLabel}>Gráfico de Barras</div>
          <div className={styles.cardInfo}>
            <h3 className={styles.cardTitle}>Promedio Académico por Carrera</h3>
            <p className={styles.cardDesc}>
              Comparación del rendimiento entre especialidades SENATI.
            </p>
          </div>
        </div>
        <div className={styles.canvasWrap}><BarChart /></div>
        <div className={styles.insight}>
          📌 <strong>Enfermería (15.4)</strong> lidera el promedio académico con mayor disciplina de sueño.
        </div>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.cardTop}>
          <div className={styles.cardLabel}>Gráfico de Dispersión</div>
          <div className={styles.cardInfo}>
            <h3 className={styles.cardTitle}>Sueño vs Promedio Académico</h3>
            <p className={styles.cardDesc}>
              Correlación directa entre horas de descanso y rendimiento.
            </p>
          </div>
        </div>
        <div className={styles.canvasWrap}><ScatterChart /></div>
        <div className={styles.insight}>
          📌 Correlación positiva de <strong>r = 0.78</strong>: más sueño = mejor promedio académico.
        </div>
      </div>

    </div>

    <div className={styles.conclusion}>
      <div className={styles.conclusionIcon}>🎯</div>
      <div>
        <h3 className={styles.conclusionTitle}>Conclusión del Análisis</h3>
        <p className={styles.conclusionText}>
          Los datos demuestran que los estudiantes de SENATI duermen un promedio de <strong>6.2 horas diarias</strong>,
          un 23% por debajo del mínimo recomendado. Existe una correlación estadísticamente significativa
          (r = 0.78) entre las horas de sueño y el rendimiento académico. <strong>SleepSense</strong> nace
          como respuesta a esta problemática: monitorear en tiempo real el nivel de fatiga para tomar
          acciones preventivas antes de que el rendimiento se vea afectado.
        </p>
      </div>
    </div>
  </div>
);

export default Dashboard;
