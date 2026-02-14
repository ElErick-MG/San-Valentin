// ============================================
// CONFIGURACIÓN PERSONALIZABLE
// ============================================
const CONFIG = {
  // Fecha de inicio de la relación (Formato: Año, Mes-1, Día, Hora, Minuto)
  startDate: new Date("2016-02-02T00:00:00"),

  // Velocidad de dibujo de ramas (ms por pixel)
  branchDrawSpeed: 7,

  // Mensajes personalizables
  messageText: `Mi amor, en este San Valentín
quiero recordarte lo agradecido que estoy
con Dios por tenerte a mi lado.

Eres mi compañera fiel,
mi apoyo en los días difíciles
y mi alegría en los momentos felices.

Cada sonrisa tuya ilumina mi vida
y cada abrazo me da la fuerza
para seguir adelante.

Gracias por tu paciencia, tu amor sincero
y por construir conmigo nuestros sueños.

No solo eres la mujer que amo:
eres mi hogar, mi paz y mi mayor bendición.

Prometo seguir cuidándote, respetándote
y amándote todos los días de mi vida.

Feliz San Valentín, mi esposa hermosa.`,

  signatureText: `— I Love You!`,

  // Colores de los corazones
  heartColors: ["#ff4d4d", "#ff9a9e", "#ff6b6b", "#ffcccc", "#d62828"],
};

// ============================================
// INICIALIZACIÓN DE ESTRELLAS EN PANTALLA INICIAL
// ============================================
function initStarsBackground() {
  const starsContainer = document.getElementById("starsBackground");
  // Crear estrellas fijas de fondo
  for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
  }
}

function createShootingStar() {
  const star = document.createElement("div");
  star.className = "shooting-star";
  star.style.top = Math.random() * 60 + "%";
  star.style.left = "-10%";

  const duration = Math.random() * 1.5 + 2;
  star.style.animationDuration = duration + "s";

  document.getElementById("shootingStars").appendChild(star);

  setTimeout(() => {
    star.remove();
  }, duration * 1000);
}

function startShootingStars() {
  // Crear algunas estrellas fugaces iniciales
  for (let i = 0; i < 3; i++) {
    setTimeout(() => createShootingStar(), i * 1000);
  }

  // Continuar creando estrellas fugaces aleatoriamente
  setInterval(() => {
    if (Math.random() > 0.4) {
      createShootingStar();
    }
  }, 1000);
}

// Inicializar estrellas al cargar la página
window.addEventListener("load", () => {
  initStarsBackground();
  startShootingStars();
});

// ============================================
// REFERENCIAS DOM
// ============================================
const startBtn = document.getElementById("startBtn");
const startOverlay = document.getElementById("startOverlay");
const groundLine = document.getElementById("groundLine");
const treeWrapper = document.getElementById("tree-wrapper");
const canvas = document.getElementById("treeCanvas");
const ctx = canvas.getContext("2d");
const messageContainer = document.getElementById("messageContainer");
const typewriterElement = document.getElementById("typewriter");
const counterTextElement = document.getElementById("counterText");
const counterNumbersElement = document.getElementById("counterNumbers");
const bgMusic = document.getElementById("backgroundMusic");

// Configurar volumen inicial
bgMusic.volume = 0.5; // 50% de volumen

// Variable para controlar el estado del mensaje
let isMessageMinimized = false;

// Canvas fade settings
let canvasInitialOpacity = 0.15;
let canvasFadeDuration = 3500;
let canvasFadeStart = null;

// Variables de estado
let isTreeBuilt = false;

function fadeCanvas(timestamp) {
  if (!canvasFadeStart) canvasFadeStart = timestamp;
  const elapsed = timestamp - canvasFadeStart;
  const t = Math.min(1, elapsed / canvasFadeDuration);
  const value = canvasInitialOpacity + t * (1 - canvasInitialOpacity);
  canvas.style.opacity = value.toString();
  if (t < 1 && !isTreeBuilt) {
    requestAnimationFrame(fadeCanvas);
  } else {
    canvas.style.opacity = "1";
  }
}

// ============================================
// INICIO - CLICK EN CORAZÓN
// ============================================
startBtn.addEventListener("click", () => {
  // Reproducir música de fondo
  bgMusic.play().catch(err => {
    console.log("Reproducción automática bloqueada:", err);
  });
  
  // Desaparecer pantalla inicial
  startOverlay.classList.add("fade-out");

  // Cambiar fondo a beige
  setTimeout(() => {
    document.body.style.background =
      "linear-gradient(135deg, #ffecd2 0%, #fcb69f 50%, #ffd1dc 100%)";
    document.body.style.transition = "background 2s ease-in-out"; // ← Añade esto
  }, 500);

  // Aparecer suelo
  setTimeout(() => {
    groundLine.classList.add("expand-ground");
  }, 500);

  // Crecer el árbol
  setTimeout(() => {
    initTree();
  }, 1000);
});

// ============================================
// INTERACTIVIDAD: MINIMIZAR/MAXIMIZAR MENSAJE
// ============================================
// Hacer clic fuera del mensaje para ver el árbol
document.body.addEventListener("click", (e) => {
  if (!messageContainer.contains(e.target) && messageContainer.classList.contains("visible")) {
    isMessageMinimized = true;
    messageContainer.classList.add("minimized");
  }
});

// Hacer clic en el mensaje para volver a mostrarlo completo
if (messageContainer) {
  messageContainer.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isMessageMinimized) {
      isMessageMinimized = false;
      messageContainer.classList.remove("minimized");
    }
  });
}

// ============================================
// LÓGICA DEL ÁRBOL (RECURSIVA CON TRIGONOMETRÍA)
// ============================================
function initTree() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvas.style.opacity = canvasInitialOpacity.toString();
  canvasFadeStart = null;
  requestAnimationFrame(fadeCanvas);
  growBranch(300, 600, 120, -90, 14);
}

function growBranch(x, y, len, angle, width) {
  const endX = x + len * Math.cos((angle * Math.PI) / 180);
  const endY = y + len * Math.sin((angle * Math.PI) / 180);
  const duration = Math.max(200, len * CONFIG.branchDrawSpeed);
  let startTime = null;
  let lastX = x;
  let lastY = y;

  function animateBranch(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const currentX = x + (endX - x) * progress;
    const currentY = y + (endY - y) * progress;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.strokeStyle = "#8B4513";
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();

    lastX = currentX;
    lastY = currentY;

    if (progress < 1) {
      requestAnimationFrame(animateBranch);
      return;
    }

    // Caso base: rama pequeña, terminar y poner corazón
    if (len < 10) {
      createHeartLeaf(endX, endY);
      if (!isTreeBuilt) {
        isTreeBuilt = true;
        setTimeout(startPhaseThree, 5000);
      }
      return;
    }

    // Recursividad: crear 2 sub-ramas
    const angleVar = Math.random() * 20 + 15;
    growBranch(endX, endY, len * 0.75, angle - angleVar, width * 0.7);
    growBranch(endX, endY, len * 0.75, angle + angleVar, width * 0.7);
  }

  requestAnimationFrame(animateBranch);
}

// ============================================
// CREAR HOJAS (CORAZONES)
// ============================================
let leafCounters = { left: 0, center: 0, right: 0 };

function createHeartLeaf(x, y) {
  const icon = document.createElement("i");
  icon.className = "bx bxs-heart leaf-heart";
  icon.style.color =
    CONFIG.heartColors[
      Math.floor(Math.random() * CONFIG.heartColors.length)
    ];
  icon.style.left = x - 300 + "px";
  icon.style.bottom = 600 - y + "px";
  treeWrapper.appendChild(icon);

  // Determinar zona del árbol para patrón balanceado
  const zone = x < 250 ? "left" : x > 350 ? "right" : "center";
  let zoneDelay = 0;

  if (zone === "left") {
    zoneDelay = leafCounters.left * 40;
    leafCounters.left++;
  } else if (zone === "right") {
    zoneDelay = 1500 + leafCounters.right * 40;
    leafCounters.right++;
  } else {
    zoneDelay = 3000 + leafCounters.center * 40;
    leafCounters.center++;
  }

  const randomDelay = Math.random() * 400;
  const totalDelay = zoneDelay + randomDelay;

  setTimeout(() => {
    icon.style.fontSize = Math.random() * 15 + 10 + "px";
  }, totalDelay);
}

// ============================================
// FASE 3: MOVER ÁRBOL Y MOSTRAR TEXTO
// ============================================
function startPhaseThree() {
  if (window.innerWidth > 768) {
    treeWrapper.classList.add("move-right");
  } else {
    treeWrapper.style.transform = "scale(0.6)";
    if (window.innerWidth <= 480) {
      treeWrapper.style.transform = "scale(0.45)";
    }
  }

  setTimeout(() => {
    if (counterTextElement) counterTextElement.classList.add("visible");
    startTimer();

    setTimeout(() => {
      if (messageContainer) messageContainer.classList.add("visible");
      typeWriterEffect();
      startFallingHearts();
      startBackgroundPetals();
    }, 3000);
  }, 2500);
}

// ============================================
// MÁQUINA DE ESCRIBIR
// ============================================
function typeWriterEffect() {
  let i = 0;
  const speed = 50;
  function type() {
    if (i < CONFIG.messageText.length) {
      typewriterElement.textContent += CONFIG.messageText.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      setTimeout(() => {
        const messageSignature =
          document.getElementById("messageSignature");
        if (messageSignature) {
          messageSignature.textContent = CONFIG.signatureText;
          messageSignature.style.opacity = "0";
          messageSignature.style.transition = "opacity 1s ease-in";
          setTimeout(() => {
            messageSignature.style.opacity = "1";
          }, 50);
        }
      }, 500);
    }
  }
  type();
}

// ============================================
// CONTADOR DE TIEMPO
// ============================================
function startTimer() {
  setInterval(() => {
    const now = new Date();
    const diff = now - CONFIG.startDate;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    const html = `<b>${d}</b> días <b>${h}</b> horas <b>${m}</b> minutos <b>${s}</b> segundos`;
    if (counterNumbersElement) counterNumbersElement.innerHTML = html;
  }, 1000);
}

// ============================================
// LLUVIA DE CORAZONES DEL ÁRBOL
// ============================================
function startFallingHearts() {
  setInterval(() => {
    const heart = document.createElement("i");
    heart.className = "bx bxs-heart";
    heart.style.position = "absolute";
    heart.style.color =
      CONFIG.heartColors[
        Math.floor(Math.random() * CONFIG.heartColors.length)
      ];
    heart.style.fontSize = Math.random() * 15 + 10 + "px";
    heart.style.opacity = 0.8;
    // Algunos corazones caen por encima del mensaje para verse en el cuadro blanco
    heart.style.zIndex = Math.random() > 0.5 ? 25 : 4;

    let startX, startY;
    if (window.innerWidth > 768) {
      startX = window.innerWidth / 2 + 250 + (Math.random() * 200 - 100);
      startY = window.innerHeight * 0.35;
    } else if (window.innerWidth > 480) {
      startX = window.innerWidth / 2 + (Math.random() * 120 - 60);
      startY = window.innerHeight - 180 - 200;
    } else {
      startX = window.innerWidth / 2 + (Math.random() * 100 - 50);
      startY = window.innerHeight - 160 - 180;
    }

    heart.style.left = startX + "px";
    heart.style.top = startY + "px";
    document.body.appendChild(heart);

    const duration = Math.random() * 3 + 3;
    const rotations = Math.random() * 3 + 2;
    const rotationDeg = rotations * 360;
    heart.style.transition = `top ${duration}s linear, opacity ${duration}s ease-in, transform ${duration}s ease-in-out`;

    setTimeout(() => {
      heart.style.top = "95%";
      heart.style.opacity = 0;
      heart.style.transform = `rotate(${rotationDeg}deg)`;
    }, 50);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }, 300);
}

// ============================================
// PÉTALOS DE FONDO
// ============================================
function startBackgroundPetals() {
  setInterval(() => {
    const petal = document.createElement("i");
    petal.className = "bx bxs-heart";
    petal.style.position = "absolute";
    petal.style.color =
      CONFIG.heartColors[
        Math.floor(Math.random() * CONFIG.heartColors.length)
      ];
    petal.style.fontSize = Math.random() * 12 + 8 + "px";
    petal.style.opacity = 0.25;
    petal.style.zIndex = 1;

    const startX = Math.random() * window.innerWidth;
    const startY = -50;
    petal.style.left = startX + "px";
    petal.style.top = startY + "px";
    document.body.appendChild(petal);

    const duration = Math.random() * 5 + 6;
    const rotations = Math.random() * 2 + 1;
    const rotationDeg = rotations * 360;
    const drift = (Math.random() - 0.5) * 100;

    petal.style.transition = `top ${duration}s linear, left ${duration}s ease-in-out, opacity ${duration}s ease-in, transform ${duration}s ease-in-out`;

    setTimeout(() => {
      petal.style.top = window.innerHeight + 50 + "px";
      petal.style.left = startX + drift + "px";
      petal.style.opacity = 0;
      petal.style.transform = `rotate(${rotationDeg}deg)`;
    }, 50);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  }, 300);
}
