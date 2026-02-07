// Configuración del juego
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');
const finalScore = document.getElementById('finalScore');

// Dimensiones
const gridSize = 20;
const gridWidth = canvas.width / gridSize;
const gridHeight = canvas.height / gridSize;

// Estado del juego
let snake = [];
let food = {};
let direction = 'right';
let nextDirection = 'right';
let score = 0;
let gameRunning = false;
let gameSpeed = 150; // Milisegundos entre actualizaciones

// Inicialización del juego
function initGame() {
    // Posición inicial de la víbora
    snake = [
        {x: 10, y: 10},
        {x: 9, y: 10},
        {x: 8, y: 10}
    ];
    
    generateFood();
    score = 0;
    direction = 'right';
    nextDirection = 'right';
    gameRunning = true;
    
    // Ocultar pantallas
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    
    // Iniciar el bucle del juego
    if (gameLoopId) {
        clearInterval(gameLoopId);
    }
    gameLoopId = setInterval(update, gameSpeed);
}

// Generar comida en posición aleatoria
function generateFood() {
    food = {
        x: Math.floor(Math.random() * gridWidth),
        y: Math.floor(Math.random() * gridHeight)
    };
    
    // Asegurarse de que la comida no aparezca sobre la víbora
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            return generateFood();
        }
    }
}

// Actualizar el estado del juego
function update() {
    if (!gameRunning) return;
    
    // Actualizar dirección
    direction = nextDirection;
    
    // Mover la víbora
    const head = {x: snake[0].x, y: snake[0].y};
    
    switch (direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }
    
    // Verificar colisión con paredes
    if (head.x < 0 || head.x >= gridWidth || head.y < 0 || head.y >= gridHeight) {
        gameOver();
        return;
    }
    
    // Verificar colisión con sí misma
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
            return;
        }
    }
    
    // Añadir nueva cabeza
    snake.unshift(head);
    
    // Verificar si ha comido comida
    if (head.x === food.x && head.y === food.y) {
        // Aumentar puntuación
        score += 10;
        // Generar nueva comida
        generateFood();
    } else {
        // Eliminar cola si no ha comido
        snake.pop();
    }
    
    // Dibujar el juego
    draw();
}

// Dibujar el juego
function draw() {
    // Limpiar canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar víbora
    snake.forEach((segment, index) => {
        if (index === 0) {
            // Cabeza de la víbora
            ctx.fillStyle = '#0f0';
        } else {
            // Cuerpo de la víbora
            ctx.fillStyle = '#0a0';
        }
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
        
        // Dibujar borde
        ctx.strokeStyle = '#000';
        ctx.strokeRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
    
    // Dibujar comida
    ctx.fillStyle = '#f00';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
    
    // Dibujar borde de la comida
    ctx.strokeStyle = '#000';
    ctx.strokeRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

// Fin del juego
function gameOver() {
    gameRunning = false;
    clearInterval(gameLoopId);
    
    // Mostrar pantalla de game over
    finalScore.textContent = score;
    gameOverScreen.classList.remove('hidden');
}

// Manejo de entradas del teclado
function handleKeydown(e) {
    // Evitar que se mueva en dirección opuesta
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'down') nextDirection = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') nextDirection = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') nextDirection = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') nextDirection = 'right';
            break;
    }
}

// Event listeners
startButton.addEventListener('click', initGame);
restartButton.addEventListener('click', initGame);
document.addEventListener('keydown', handleKeydown);

// Inicializar el canvas
draw();

let gameLoopId;