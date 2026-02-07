# Proyecto: Juego Snake (Víbora)

## Descripción General
Crear un juego clásico Snake utilizando HTML, CSS y JavaScript. El juego consistirá en una víbora que se mueve por una cuadrícula recogiendo comida para crecer, evitando chocar con las paredes o consigo misma.

## Estructura del Proyecto
```
snake-game/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Componentes y Funcionalidades

### 1. Estructura de Proyecto
- Crear directorio para el proyecto
- Crear archivos HTML, CSS y JavaScript principales
- Configurar archivo README para documentación

### 2. Tablero del Juego
- Canvas HTML de 600x600 pixels
- Cuadrícula de 20x20 pixels
- Tablero de 30x30 cuadrados
- Color de fondo oscuro para mejor visualización

### 3. Víbora
- Objeto con posición inicial en el centro del tablero
- Longitud inicial de 3 segmentos
- Movimiento en 4 direcciones (arriba, abajo, izquierda, derecha)
- Segmentos coloreados para distinguir cabeza y cuerpo

### 4. Comida
- Generación aleatoria de posición
- Apariencia visual distintiva
- Respuesta al consumo por la víbora

### 5. Sistema de Colisiones
- Detectar choque con paredes (fin del juego)
- Detectar choque con cuerpo de la víbora (fin del juego)
- Detectar consumo de comida (aumento de longitud)

### 6. Puntuación
- Contador de puntos (1 punto por comida)
- Mostrar puntuación en pantalla
- Mostrar mensaje de puntuación final

### 7. Pantallas
- Pantalla de inicio con instrucciones
- Pantalla de fin de juego con puntuación
- Opción para reiniciar el juego

### 8. Controles
- Teclas de dirección (flechas) para mover la víbora
- Botón de reinicio
- Soporte para teclado y mouse

## Etapas de Desarrollo

### Fase 1: Configuración Inicial
1. Crear estructura básica de archivos
2. Configurar HTML con canvas
3. Establecer estilos básicos con CSS

### Fase 2: Implementación Básica
1. Crear objeto de víbora con movimiento
2. Implementar generación aleatoria de comida
3. Añadir detección de colisiones simples

### Fase 3: Características Avanzadas
1. Implementar sistema completo de puntuación
2. Crear pantallas de inicio y fin de juego
3. Añadir control por teclado completo

### Fase 4: Refinamiento Final
1. Mejorar la UI/UX
2. Añadir efectos visuales
3. Probar y ajustar el juego

## Requisitos Técnicos
- Navegador moderno que soporte HTML5 Canvas y JavaScript
- Sin dependencias externas
- Código altamente comentado para fácil entendimiento
- Estructura modular para facilitar mantenimiento

## Criterios de Éxito
- El juego debe ejecutarse sin errores
- La víbora debe moverse correctamente
- La comida debe generarse aleatoriamente
- El sistema de colisiones debe funcionar correctamente
- La puntuación debe actualizarse correctamente
- Las pantallas de inicio y fin deben mostrar información clara
- El juego debe ser jugable desde el navegador