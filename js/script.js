// Seleciona o elemento HTML com a classe 'mario'
const mario = document.querySelector('.mario');

// Seleciona o elemento HTML com a classe 'pipe'
const pipe = document.querySelector('.pipe');

// Cria um novo elemento 'div' para exibir a distância percorrida
const distanceDisplay = document.createElement('div');

// Inicializa a variável para armazenar a distância percorrida
let distanceTraveled = 0;

// Adiciona a classe 'distance-display' ao elemento criado para exibir a distância
distanceDisplay.classList.add('distance-display');

// Define o texto inicial para exibir a distância como 'Distância: 0m'
distanceDisplay.innerText = 'Distância: 0m';

// Adiciona o elemento de exibição da distância ao elemento com a classe 'game-board'
document.querySelector('.game-board').appendChild(distanceDisplay);

// Configurações dos áudios
const audio1 = new Audio('../audios/mario_coin_sound.mp3'); // primeiro áudio do checkpoint
const audio2 = new Audio('../audios/marioFalando.mp3');     // segundo áudio do checkpoint
const jumpAudio = new Audio('../audios/maro-jump-sound-effect_1.mp3');    // áudio que toca quando ele pula

// Variável para controlar o próximo checkpoint
let nextCheckpoint = 500;

// Função que define o salto do personagem Mario
const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);

    // Toca o áudio de pulo sempre que ele pular
    jumpAudio.currentTime = 0; // reinicia o áudio caso esteja tocando
    jumpAudio.play().catch(err => console.log("Erro ao tocar áudio de pulo:", err));
}

// Loop principal do jogo, que executa a cada 10 milissegundos
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
    distanceTraveled++;
    distanceDisplay.innerText = `Distância: ${distanceTraveled}m`;

    // Toca os áudios a cada 500 pontos
    if (distanceTraveled >= nextCheckpoint) {
        audio1.play();
        audio1.onended = () => {
            audio2.play();
        }
        nextCheckpoint += 500;
    }

    // Condições de fim de jogo
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = '../images/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        clearInterval(loop);
    }

}, 10);

// Adiciona um evento de escuta para capturar as teclas pressionadas
document.addEventListener('keydown', jump);
