const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Define o tamanho inicial
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Texto que vai cair
const word = 'TE AMO';
const fontSize = 24;
const columns = Math.floor(canvas.width / (ctx.measureText(word).width + 20));
const drops = [];

// Inicializa as gotas (cada uma é uma palavra TE AMO)
for (let i = 0; i < columns; i++) {
  drops[i] = Math.random() * canvas.height; // posição inicial aleatória
}

// Função principal de desenho
function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ff66cc';
  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    ctx.fillText(word, i * (fontSize * 2.5), drops[i] * fontSize);
    drops[i] += 0.8;
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
  }
}
setInterval(drawMatrix, 35);

// Redimensiona dinamicamente
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ===== EFEITO DE EXPLOSÃO DE CORAÇÕES =====
function createHeartExplosion(x, y) {
  const count = 15;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.classList.add('heart');
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
    heart.style.setProperty('--y', `${(Math.random() - 0.5) * 200}px`);
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  }
}
window.addEventListener('click', (e) => {
  createHeartExplosion(e.clientX, e.clientY);
});

// ===== MÚSICA DE FUNDO =====
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    music.play();
    musicBtn.textContent = '🔇 Parar Música';
    isPlaying = true;
  } else {
    music.pause();
    musicBtn.textContent = '🎵 Tocar Música';
    isPlaying = false;
  }
});
