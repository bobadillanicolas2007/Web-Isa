/* =====================================================================
   ÁREA DE CONFIGURACIÓN RÁPIDA
   Todo lo que probablemente quieras personalizar está aquí arriba.
   ===================================================================== */

// ► FECHA DEL CONTADOR: cámbiala por la fecha que quieras contar
//   Formato: "AAAA-MM-DDTHH:MM:SS"
const COUNTER_START_DATE = new Date("2025-01-26T00:00:00");

// ► FRASE DEL INTRO (pantalla negra inicial)
const INTRO_PHRASE = "Hay algo que quiero mostrarte...";

// ► FRASE QUE APARECE AL TERMINAR EL VIDEO
const VIDEO_END_PHRASE = "Gracias por llegar a mi vida.";

// ► FRASES DEL FINAL
const FINAL_PHRASE_1 = "Eres la mejor casualidad que me ha pasado.";
const FINAL_PHRASE_2 = "Te amo ❤";

// ► RAZONES POR LAS QUE LA AMO
//   Reemplaza cada texto de ejemplo por tus propias 100 razones.
//   Puedes dejar menos si quieres, el botón elige una al azar cada vez.
const REASONS = [
  "Razón #1: Por como me haces sentir cuando estoy a tu lado.",
  "Razón #2: Por tu hermosa sonrisa.",
  "Razón #3: Porque eres mi mayor apoyo.",
  "Razón #4: Por los pequeños detalles juntos.",
  "Razón #5: Porque haces que las cosas simples sean extraordinarias.",
  "Razón #6: Por tu sentido del humor.",
  "Razón #7: Por como me escuchas.",
  "Razón #8: Porque somos el mejor equipo.",
  "Razón #9: Porque me tienes paciencia jajaja.",
  "Razón #10: Por tu autenticidad.",
  "Razón #11: Por el hogar que hemos construido.",
  "Razón #12: Por como me miras.",
  "Razón #13: Por nuestro sueños compartidos.",
  "Razón #14: SIMPLEMENTE PORQUE ERES TU.",

];

// ► FRASES SORPRESA DE LOS CORAZONES FLOTANTES
const SECRET_MESSAGES = [
  "Eres mi lugar favorito del mundo.",
  "Contigo, hasta lo simple se vuelve especial.",
  "Cada día elijo quererte un poco más.",
  "Tu sonrisa es mi cosa favorita.",
  "Gracias por existir.",
  "Eres el hogar que no sabía que buscaba.",
  "Contigo el tiempo se siente diferente.",
  "Sigues siendo mi persona favorita.",
];

/* =====================================================================
   FIN DEL ÁREA DE CONFIGURACIÓN
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initIntro();
  initMusic();
  initEnvelope();
  initScrollReveal();
  initVideo();
  initReasons();
  initCounter();
  initFloatingHearts();
  initFinalSection();
});

/* ---------------------------------------------------------------------
   1. CIELO ESTRELLADO (canvas de fondo, siempre activo)
   --------------------------------------------------------------------- */
function initStars(){
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w, h;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.floor((w * h) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.2,
      baseAlpha: Math.random() * 0.6 + 0.2,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw(t){
    ctx.clearRect(0, 0, w, h);
    for(const s of stars){
      const alpha = s.baseAlpha + Math.sin(t * s.twinkleSpeed + s.phase) * 0.25;
      ctx.beginPath();
      ctx.fillStyle = `rgba(246, 239, 226, ${Math.max(0, Math.min(1, alpha))})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
}

/* ---------------------------------------------------------------------
   2. PANTALLA DE INICIO: máquina de escribir + botón entrar
   --------------------------------------------------------------------- */
function initIntro(){
  const textEl = document.getElementById('intro-typewriter');
  const btn = document.getElementById('enter-btn');
  const introScreen = document.getElementById('intro-screen');
  const mainContent = document.getElementById('main-content');
  const musicBtn = document.getElementById('music-toggle');

  typewriter(textEl, INTRO_PHRASE, 55, () => {
    textEl.classList.add('done');
    btn.hidden = false;
    btn.classList.add('show');
  });

  btn.addEventListener('click', () => {
    introScreen.classList.add('hide');
    musicBtn.hidden = false;
    setTimeout(() => {
      mainContent.hidden = false;
      requestAnimationFrame(() => mainContent.classList.add('reveal'));
      revealOnLoadSections();
    }, 300);
  }, { once: true });
}

// Efecto de máquina de escribir genérico
function typewriter(el, text, speed, onDone){
  el.textContent = '';
  let i = 0;
  (function tick(){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, speed);
    } else if (onDone) {
      onDone();
    }
  })();
}

/* ---------------------------------------------------------------------
   3. MÚSICA DE FONDO
   --------------------------------------------------------------------- */
function initMusic(){
  const btn = document.getElementById('music-toggle');
  const icon = document.getElementById('music-icon');
  const label = document.getElementById('music-label');
  const audio = document.getElementById('bg-music');
  let playing = false;

  btn.addEventListener('click', () => {
    if(!playing){
      audio.volume = 0.6;
      audio.play().then(() => {
        playing = true;
        icon.textContent = '🔊';
        label.textContent = 'Pausar música';
        btn.classList.add('playing');
      }).catch(() => {
        label.textContent = 'Agrega music/song.mp3';
      });
    } else {
      audio.pause();
      playing = false;
      icon.textContent = '🔈';
      label.textContent = 'Activar música';
      btn.classList.remove('playing');
    }
  });
}

/* ---------------------------------------------------------------------
   4. SOBRE Y CARTA INTERACTIVA
   --------------------------------------------------------------------- */
function initEnvelope(){
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter-paper');

  envelope.addEventListener('click', () => {
    if(envelope.classList.contains('opened')) return;
    envelope.classList.add('opened');
    setTimeout(() => {
      letter.classList.add('show');
    }, 500);
  });
}

/* ---------------------------------------------------------------------
   5. REVELADO AL HACER SCROLL (fade-up genérico para secciones)
   --------------------------------------------------------------------- */
function initScrollReveal(){
  const targets = document.querySelectorAll(
    '.section-eyebrow, .section-title, .section-hint, .memory-item, .video-frame'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        entry.target.classList.add('reveal-el');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  targets.forEach(el => observer.observe(el));
}

// Revela la parte superior del contenido inmediatamente al entrar
function revealOnLoadSections(){
  const first = document.querySelectorAll(
    '#letter-section .section-eyebrow, #letter-section .section-title, #letter-section .section-hint'
  );
  first.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('in-view', 'reveal-el');
    }, i * 150);
  });
}

/* ---------------------------------------------------------------------
   6. VIDEO: frase animada al terminar
   --------------------------------------------------------------------- */
function initVideo(){
  const video = document.getElementById('love-video');
  const msg = document.getElementById('video-end-message');
  let shown = false;

  video.addEventListener('ended', () => {
    if(shown) return;
    shown = true;
    typewriter(msg, VIDEO_END_PHRASE, 55, () => msg.classList.add('done'));
  });
}

/* ---------------------------------------------------------------------
   7. RAZONES POR LAS QUE TE AMO
   --------------------------------------------------------------------- */
function initReasons(){
  const btn = document.getElementById('reason-btn');
  const textEl = document.getElementById('reason-text');
  let lastIndex = -1;

  btn.addEventListener('click', () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * REASONS.length);
    } while (idx === lastIndex && REASONS.length > 1);
    lastIndex = idx;

    textEl.classList.add('swap');
    setTimeout(() => {
      textEl.textContent = REASONS[idx];
      textEl.classList.remove('swap');
    }, 350);
  });
}

/* ---------------------------------------------------------------------
   8. CONTADOR EN VIVO
   --------------------------------------------------------------------- */
function initCounter(){
  const daysEl = document.getElementById('count-days');
  const hoursEl = document.getElementById('count-hours');
  const minutesEl = document.getElementById('count-minutes');
  const secondsEl = document.getElementById('count-seconds');

  function update(){
    const now = new Date();
    let diff = Math.max(0, now - COUNTER_START_DATE);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ---------------------------------------------------------------------
   9. CORAZONES FLOTANTES CON MENSAJES OCULTOS
   --------------------------------------------------------------------- */
function initFloatingHearts(){
  const container = document.getElementById('floating-hearts');
  const popup = document.getElementById('secret-popup');
  const popupText = document.getElementById('secret-popup-text');
  let popupTimeout;

  function spawnHeart(){
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤';
    heart.style.left = Math.random() * 96 + 2 + 'vw';
    heart.style.setProperty('--size', (Math.random() * 1.1 + 0.9) + 'rem');
    heart.style.setProperty('--op', (Math.random() * 0.35 + 0.35).toFixed(2));
    heart.style.setProperty('--dur', (Math.random() * 8 + 12) + 's');
    heart.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');

    // ~1 de cada 4 corazones esconde un mensaje sorpresa
    const isSecret = Math.random() < 0.28;
    if(isSecret){
      heart.classList.add('is-secret');
    }

    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      const msg = isSecret
        ? SECRET_MESSAGES[Math.floor(Math.random() * SECRET_MESSAGES.length)]
        : SECRET_MESSAGES[Math.floor(Math.random() * SECRET_MESSAGES.length)];
      showSecret(msg);
      heart.remove();
    });

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 22000);
  }

  function showSecret(msg){
    clearTimeout(popupTimeout);
    popupText.textContent = msg;
    popup.hidden = false;
    requestAnimationFrame(() => popup.classList.add('show'));
    popupTimeout = setTimeout(() => {
      popup.classList.remove('show');
      setTimeout(() => { popup.hidden = true; }, 500);
    }, 3200);
  }

  setInterval(spawnHeart, 1800);
  // primeros corazones con pequeño delay para no saturar el inicio
  setTimeout(spawnHeart, 1000);
}

/* ---------------------------------------------------------------------
   10. SECCIÓN FINAL: frases animadas + lluvia de pétalos
   --------------------------------------------------------------------- */
function initFinalSection(){
  const section = document.getElementById('final-section');
  const heart = document.getElementById('final-heart');
  const line1 = document.getElementById('final-line-1');
  const line2 = document.getElementById('final-line-2');
  let triggered = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !triggered){
        triggered = true;
        heart.classList.add('pop');

        setTimeout(() => {
          line1.style.opacity = 1;
          typewriter(line1, FINAL_PHRASE_1, 45, () => {
            setTimeout(() => {
              typewriter(line2, FINAL_PHRASE_2, 65, () => {
                line2.classList.add('done');
                startPetals();
              });
            }, 500);
          });
        }, 900);

        observer.unobserve(section);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(section);
}

/* ---------------------------------------------------------------------
   11. LLUVIA DE PÉTALOS DE ROSA
   --------------------------------------------------------------------- */
function startPetals(){
  const canvas = document.getElementById('petals-canvas');
  canvas.classList.add('active');
  const ctx = canvas.getContext('2d');
  let w, h, petals;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  petals = Array.from({ length: 60 }, () => makePetal());

  function makePetal(){
    return {
      x: Math.random() * w,
      y: -20 - Math.random() * h,
      size: Math.random() * 10 + 8,
      speedY: Math.random() * 1.2 + 0.6,
      speedX: Math.random() * 0.6 - 0.3,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      sway: Math.random() * Math.PI * 2,
      hue: Math.random() * 18 + 340, // rosados/rojos
    };
  }

  function drawPetal(p){
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = `hsla(${p.hue}, 65%, 68%, 0.85)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    for(const p of petals){
      p.sway += 0.02;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.sway) * 0.4;
      p.rot += p.rotSpeed;

      if(p.y > h + 20){
        Object.assign(p, makePetal(), { y: -20 });
      }
      drawPetal(p);
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}