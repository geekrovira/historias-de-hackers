// ============================================================
// 🎭 HISTORIAS DE HACKERS — The Script
// ============================================================

(function() {
  'use strict';

  // ─── MATRIX RAIN ───
  const canvas = document.getElementById('matrixCanvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[]|&^%$#@!';
  const fontSize = 12;
  const cols = Math.floor(canvas.width / fontSize);
  const drops = Array(cols).fill(1);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff88';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  let matrixInterval = setInterval(drawMatrix, 50);

  // ─── NAVBAR HIDE/SHOW ───
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    lastScrollY = currentScrollY;
  });

  // ─── SCROLL TO GRID ───
  window.scrollToGrid = function() {
    document.getElementById('stories').scrollIntoView({ behavior: 'smooth' });
  };

  // ─── TERMINAL TYPEWRITER ───
  const termBody = document.getElementById('termBody');
  const introLines = [
    '[SYSTEM] Cargando base de datos de amenazas...',
    '[SYSTEM] Accediendo a archivos clasificados...',
    '[SYSTEM] 20 perfiles encontrados.',
    '[SYSTEM] Tiempo de actividad: 1970 - presente.',
    '[SYSTEM] Nivel de amenaza: VARIABLE.',
    '[SYSTEM] ¿Preparado para la verdad? █'
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeTerminal() {
    if (lineIndex >= introLines.length) return;

    const currentLine = introLines[lineIndex];
    termBody.innerHTML = introLines.slice(0, lineIndex).join('<br>') + '<br>';

    if (!isDeleting) {
      const visible = currentLine.substring(0, charIndex + 1);
      termBody.innerHTML += visible + '<span class="term-cursor">█</span>';
      charIndex++;

      if (charIndex >= currentLine.length) {
        isDeleting = true;
        setTimeout(typeTerminal, 800);
        return;
      }
      setTimeout(typeTerminal, 30 + Math.random() * 40);
    } else {
      lineIndex++;
      charIndex = 0;
      isDeleting = false;
      setTimeout(typeTerminal, 200);
    }
  }

  // Start terminal after a delay
  setTimeout(typeTerminal, 500);

  // ─── RENDER STORIES GRID ───
  const grid = document.getElementById('storiesGrid');

  function hexToRgb(hex) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '0, 255, 136';
  }

  hackerStories.forEach((story, index) => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.style.setProperty('--card-color', story.color);
    card.style.setProperty('--card-rgb', hexToRgb(story.color));
    card.dataset.index = index;

    card.innerHTML = `
      <span class="card-icon">${story.image}</span>
      <div class="card-name">${story.name}</div>
      <span class="card-alias" style="color:${story.color}">${story.alias}</span>
      <span class="card-era">${story.era}</span>
      <div class="card-short">${story.short}</div>
      <span class="card-number">#${('0' + story.id).slice(-2)}</span>
    `;

    card.addEventListener('click', () => openModal(index));
    grid.appendChild(card);
  });

  // ─── INTERSECTION OBSERVER FOR CARDS ───
  const cards = document.querySelectorAll('.story-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));

  // ─── MODAL ───
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalIcon = document.getElementById('modalIcon');
  const modalAlias = document.getElementById('modalAlias');
  const modalEra = document.getElementById('modalEra');
  const modalName = document.getElementById('modalName');
  const modalTagline = document.getElementById('modalTagline');
  const modalStory = document.getElementById('modalStory');
  const modalQuote = document.getElementById('modalQuote');
  const modalLesson = document.getElementById('modalLesson');

  function openModal(index) {
    const h = hackerStories[index];
    modalIcon.textContent = h.image;
    modalAlias.textContent = h.alias;
    modalEra.textContent = h.era;
    modalName.textContent = h.name;
    modalTagline.textContent = h.short;
    modalStory.textContent = h.full;
    modalQuote.textContent = `"${h.quote}"`;
    modalLesson.textContent = h.lesson;

    // Color accent on modal quote
    const quoteBox = document.querySelector('.modal-quote-box');
    quoteBox.style.borderLeftColor = h.color;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Type effect for the story
    modalStory.style.opacity = '0';
    modalStory.textContent = '';
    let si = 0;
    const fullText = h.full;
    function typeStory() {
      if (si < fullText.length) {
        modalStory.textContent += fullText[si];
        si++;
        setTimeout(typeStory, 5 + Math.random() * 8);
      } else {
        modalStory.style.opacity = '1';
      }
    }
    setTimeout(typeStory, 300);
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ─── EASTER EGG ───
  const eggTrigger = document.getElementById('eggTrigger');
  const eggTerminal = document.getElementById('eggTerminal');
  const eggClose = document.getElementById('eggClose');
  const eggAscii = document.getElementById('eggAscii');
  let eggClicks = 0;

  // Konami code
  let konamiBuffer = [];
  const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  document.addEventListener('keydown', (e) => {
    konamiBuffer.push(e.key);
    if (konamiBuffer.length > konamiSequence.length) {
      konamiBuffer.shift();
    }
    if (konamiBuffer.join(',') === konamiSequence.join(',')) {
      showEasterEgg();
      konamiBuffer = [];
    }
  });

  eggTrigger.addEventListener('click', () => {
    eggClicks++;
    if (eggClicks >= 5) {
      showEasterEgg();
      eggClicks = 0;
    }
  });

  function showEasterEgg() {
    eggAscii.textContent = `
        ░░░░░░░░░░░░░░░░░░░░░░░░░
        ░░░░░░▄▄▄▄▄▄▄▄▄▄░░░░░░░░
        ░░░░▄████████████▄░░░░░░
        ░░░████████████████░░░░░
        ░░░████████████████░░░░░
        ░░░░▀████████████▀░░░░░░
        ░░░░░░▀▀▀▀▀▀▀▀▀▀░░░░░░░░
        ░░░░░░░░░░░░░░░░░░░░░░░░░
    `;
    eggTerminal.classList.add('active');
  }

  eggClose.addEventListener('click', () => {
    eggTerminal.classList.remove('active');
  });

  // ─── PARALLAX GLOW ON HERO ───
  const hero = document.getElementById('hero');
  hero.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    const glitch = document.querySelector('.glitch');
    if (glitch) {
      glitch.style.textShadow = `${x * -1}px ${y * -1}px 20px rgba(0,255,136,0.15), ${x}px ${y}px 20px rgba(255,0,102,0.1)`;
    }
  });

  hero.addEventListener('mouseleave', () => {
    const glitch = document.querySelector('.glitch');
    if (glitch) {
      glitch.style.textShadow = '';
    }
  });

  // ─── RANDOM STAT COUNTER ───
  const statCount = document.getElementById('statCount');
  if (statCount) {
    let count = 0;
    const target = 20;
    const interval = setInterval(() => {
      count++;
      statCount.textContent = count;
      if (count >= target) clearInterval(interval);
    }, 40);
  }

  // ─── UPDATE NAV STATS ───
  const navStats = document.querySelector('.nav-stats');
  if (navStats) {
    navStats.textContent = `// ${hackerStories.length} PERFILES · ${new Date().getFullYear()}`;
  }

  // ─── FALLBACK: IF NO TERMINAL BY 8s, SHOW ALL ───
  setTimeout(() => {
    if (lineIndex < introLines.length) {
      termBody.innerHTML = introLines.join('<br>') + '<br><span class="term-cursor">█</span>';
      lineIndex = introLines.length;
    }
  }, 8000);

  // ─── CONSOLE EASTER EGG ───
  console.log('%c🎭 Historias de Hackers', 'font-size:24px; color:#00ff88; font-weight:bold;');
  console.log('%cBienvenido, curioso. ¿Encontraste el easter egg?', 'color:#ff0066; font-size:14px;');
  console.log('%cHint: Prueba el botón verde en la esquina... o el código Konami.', 'color:#888; font-size:12px;');

})();
