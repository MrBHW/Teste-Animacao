// ─── Referências ao DOM ──────────────────────────────
const scene   = document.getElementById('scene');
const canvas  = document.getElementById('sprite');
const ctx     = canvas.getContext('2d');

// ─── Configurações de Animação ────────────────────────
const TOTAL_FRAMES = 6;
const SPEED        = 1.5; // Velocidade do movimento (mais lento)
const FRAME_SPEED  = 15;  // Velocidade da troca de pés (mais natural)

// ─── Carregamento das Imagens ────────────────────────
const walkImages = [];
let imagesLoaded = 0;

// Primeiro, definimos as funções para que o loop possa ser chamado
function drawCharacter(frame, facingRight) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const currentImg = walkImages[frame];
    if (!currentImg) return;

    // Centraliza a boneca dentro da largura do Canvas
    const dw = canvas.width * 0.8; 
    const dh = canvas.height;
    const dx = (canvas.width - dw) / 2;

    ctx.save();
    if (!facingRight) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
    }
    ctx.drawImage(currentImg, dx, 0, dw, dh);
    ctx.restore();
}

function loop() {
    const sceneW = scene.offsetWidth;
    walking = false;

    if (keys['ArrowRight']) {
        x = Math.min(sceneW - 50, x + SPEED);
        facingRight = true;
        walking = true;
    } else if (keys['ArrowLeft']) {
        x = Math.max(50, x - SPEED);
        facingRight = false;
        walking = true;
    }

    if (walking) {
        frameCounter++;
        if (frameCounter >= FRAME_SPEED) {
            frameIndex = (frameIndex + 1) % TOTAL_FRAMES;
            frameCounter = 0;
        }
    } else {
        frameIndex = 0; // Frame parado
    }

    canvas.style.left = x + 'px';
    drawCharacter(frameIndex, facingRight);

    requestAnimationFrame(loop);
}

// ─── Estado do Personagem ────────────────────────────
let x            = 120;
let walking      = false;
let facingRight  = true;
let frameIndex   = 0;
let frameCounter = 0;
const keys       = {};

// ─── Eventos de Teclado ──────────────────────────────
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        keys[e.key] = true;
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// ─── Início do Carregamento ──────────────────────────
for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = `walk${i}.png`;
    
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === TOTAL_FRAMES) {
            loop(); // Inicia o jogo apenas quando todas carregarem
        }
    };

    img.onerror = () => {
        console.error("Erro ao carregar a imagem: " + img.src);
    };

    walkImages.push(img); // Adiciona ao array para uso no drawCharacter
}