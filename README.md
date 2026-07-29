<div align="center">

# ❤️ San Valentín — Web Romántica Interactiva 💖

  <p align="center">
    <b>Una experiencia digital mágica e interactiva creada para celebrar el amor en San Valentín.</b>
  </p>

  <p align="center">
    <a href="#-características-principales">Características</a> •
    <a href="#-demostración-y-estructura">Estructura</a> •
    <a href="#-inicio-rápido">Inicio Rápido</a> •
    <a href="#%EF%B8%8F-gu%C3%ADa-de-personalizaci%C3%B3n">Personalización</a> •
    <a href="#%EF%B8%8F-tecnolog%C3%ADas-utilizadas">Tecnologías</a>
  </p>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Design-Responsive-ff69b4?style=for-the-badge)

</div>

---

## 📖 Descripción General

**San Valentín Interactivo** es un proyecto web diseñado para regalar una experiencia inolvidable a esa persona especial. Combina animaciones procedimentales en **HTML5 Canvas**, música de fondo, efectos visuales de cielo estrellado y un contador de tiempo de relación en vivo con máquina de escribir personalizada.

El repositorio ofrece dos enfoques de implementación:

1. **Estructura Modular (`San-Valentin/`)**: Separación limpia entre marcas HTML, estilos CSS y lógica JS, ideal para desarrollo y mantenibilidad.
2. **Edición Standalone / Portátil (`Proyecto-San Valentin/`)**: Páginas HTML autocontenidas (incluyendo la variante de Árbol de Corazones y el Jardín de Girasoles en 3D).

---

## ✨ Características Principales

- 🌳 **Árbol Fractal de Corazones (HTML5 Canvas 2D)**: Animación fluida de crecimiento de ramas con florecimiento progresivo de corazones multicolor y lluvia de hojas flotantes.
- ⏳ **Contador de Relación en Tiempo Real**: Calcula con precisión los años, meses, días, horas, minutos y segundos transcurridos desde la fecha de inicio.
- 📜 **Carta con Máquina de Escribir**: Revela dinámicamente un mensaje romántico personalizado con efecto de cursor parpadeante.
- 🌌 **Cielo Estrellado Dinámico**: Fondo animado con estrellas titilantes y estrellas fugaces aleatorias.
- 🎵 **Música Ambiental Automática**: Reproducción continua de audio de fondo activada al interactuar con el botón de inicio.
- 🌻 **Variante Jardín de Girasoles**: Una escena adicional con girasoles animados en perspectiva 3D CSS.
- 📱 **100% Responsivo & Mobile First**: Se adapta perfectamente a teléfonos inteligentes, tablets y monitores.

---

## 📁 Estructura del Proyecto

```text
San-Valentin/
├── LICENSE                        # Licencia MIT del proyecto
├── README.md                      # Documentación principal
│
├── San-Valentin/                  # 🚀 Estructura Modular Recomendada
│   ├── San_Valentin.html          # Punto de entrada HTML5
│   ├── styles.css                 # Estilos CSS3, efectos y responsive
│   └── script.js                  # Lógica del Canvas, animación y contador
│
└── Proyecto-San Valentin/         # 📦 Versiones Standalone (Todo en uno)
    ├── San-Valentin.html          # Árbol de corazones completo en un solo archivo
    └── San-Valentin_Girasoles.html# Jardín de Girasoles animado en 3D
```

---

## 🚀 Inicio Rápido

No requiere instalación de dependencias ni Node.js. Al ser un proyecto web nativo en Vanilla JS, solo necesitas clonarlo y abrirlo en tu navegador.

### 1. Clonar el repositorio

```bash
git clone https://github.com/ElErick-MG/San-Valentin.git
cd San-Valentin
```

### 2. Ejecutar la aplicación

- **Opción A (Recomendada - Servidor Local)**: Usa la extensión **Live Server** en VS Code o ejecuta:
  ```bash
  npx serve .
  ```
- **Opción B (Directa)**: Abre directamente el archivo [San_Valentin.html](file:///d:/levantamientoProyectos/San-Valentin/San-Valentin/San_Valentin.html) en tu navegador preferido.

---

## ⚙️ Guía de Personalización

Toda la configuración principal se encuentra centralizada en el objeto `CONFIG` al inicio del archivo [script.js](file:///d:/levantamientoProyectos/San-Valentin/San-Valentin/script.js):

```javascript
const CONFIG = {
  // 1. Fecha de inicio de la relación (Año-Mes-DíaTHora:Minuto:Segundo)
  startDate: new Date("2016-02-02T00:00:00"),

  // 2. Velocidad de dibujo del árbol (ms por píxel)
  branchDrawSpeed: 7,

  // 3. Mensaje personalizado de la carta
  messageText: `Mi amor, en este San Valentín...`,

  // 4. Firma al final de la carta
  signatureText: `— Con todo mi amor, Tu Nombre`,

  // 5. Paleta de colores para las hojas de corazón
  heartColors: ["#ff4d4d", "#ff9a9e", "#ff6b6b", "#ffcccc", "#d62828"],
};
```

### 🎵 Cambiar la Música de Fondo

Para cambiar la canción de fondo, modifica la etiqueta `<audio>` en el archivo [San_Valentin.html](file:///d:/levantamientoProyectos/San-Valentin/San-Valentin/San_Valentin.html):

```html
<audio id="backgroundMusic" loop>
  <source src="TU_ENLACE_O_RUTA_DE_AUDIO.mp3" type="audio/mpeg" />
</audio>
```

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Semántica web y elemento `<canvas>` 2D.
- **CSS3**: Variables CSS (Custom Properties), Flexbox, CSS Grid, transformaciones y animaciones 3D.
- **JavaScript (ES6+)**: Animaciones con `requestAnimationFrame`, manipulación del DOM y eventos.
- **Boxicons & Google Fonts**: Iconografía vectorial y tipografía _Nunito_.

---

## 📄 Licencia

Este proyecto se encuentra bajo la Licencia **MIT**. Consulta el archivo [LICENSE](file:///d:/levantamientoProyectos/San-Valentin/LICENSE) para más detalles.

---

<div align="center">
  <sub>Diseñado con ❤️ por <a href="https://github.com/ElErick-MG">ElErick_MG</a></sub>
  <sub>| erickdevlml@gmail.com</sub>
</div>
