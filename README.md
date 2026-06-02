# SleepSense 🌙

Aplicación web de detección de sueño con Inteligencia Artificial. SleepSense utiliza IA para detectar tu nivel de sueño en tiempo real a través de tu cámara web.

## 🎨 Características

- **Detección en tiempo real**: Analiza tu expresión facial al instante
- **Resultados inteligentes**: Clasificación en tres niveles: Alto, Bajo o Fatiga
- **Privacidad primero**: Todo el procesamiento ocurre en tu dispositivo
- **Interfaz moderna**: Diseño oscuro, profesional y responsive
- **Fácil de usar**: Interfaz simple, rápida e intuitiva

## 🚀 Instalación

1. **Clona el repositorio** (o navega al directorio del proyecto):
   ```bash
   cd ProyectoSueño
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Inicia la aplicación**:
   ```bash
   npm start
   ```

4. Abre tu navegador en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
ProyectoSueño/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.module.css
│   │   ├── Features/
│   │   │   ├── Features.jsx
│   │   │   └── Features.module.css
│   │   ├── ResultCard/
│   │   │   ├── ResultCard.jsx
│   │   │   └── ResultCard.module.css
│   │   └── DetectionApp/
│   │       ├── DetectionApp.jsx
│   │       └── DetectionApp.module.css
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Uso

1. **Navegación**: Usa la barra de navegación para moverte entre secciones
2. **Hero Section**: Desplázate a la sección de detección usando el botón "Probar ahora"
3. **Detección**:
   - Haz clic en "Activar cámara" para comenzar
   - Posiciónate frente a la cámara con buena iluminación
   - El sistema analizará tu expresión facial
   - Los resultados se mostrarán en tiempo real

## 🧪 Modo Desarrollo

La aplicación incluye un botón de simulación para pruebas:
- Botón "🧪 Simular resultado (Dev)" en el panel izquierdo
- Cicla entre los tres estados: Alto → Bajo → Fatiga → Alto...
- Útil para probar la interfaz sin necesidad de modelo de IA

## 🔮 Integración Futura - Teachable Machine

El código está preparado para integrar un modelo de Teachable Machine:

1. **Cargar el modelo**: Descomenta la función `cargarModeloTeachableMachine()` en `DetectionApp.jsx`
2. **Realizar predicciones**: Descomenta la función `realizarPrediccion()` en `DetectionApp.jsx`
3. **Archivos del modelo**: Coloca `model.json` y `weights.bin` en la carpeta `public/model/`

## 🎨 Diseño

- **Colores principales**:
  - Negro profundo: `#0a0a0f`
  - Púrpura: `#7c3aed`
  - Verde neón: `#00ff88`
- **Fuente**: Inter (Google Fonts)
- **Responsive**: Optimizado para desktop y tablet

## 🛠️ Tecnologías

- React 18.2.0
- CSS Modules
- React Scripts 5.0.1

## 📝 Notas

- La aplicación requiere permisos de cámara para funcionar
- Todo el procesamiento se realiza localmente en el navegador
- No se envían datos a servidores externos
