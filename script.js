// Inicialización de efectos
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar efecto tilt en las tarjetas
    VanillaTilt.init(document.querySelectorAll(".calc-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });
    
    // Crear partículas animadas
    createParticles();
    
    // Efecto de escritura en el header
    typeWriter();
});

// Crear partículas en el fondo
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Posición aleatoria
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        
        particle.style.left = `${left}vw`;
        particle.style.animationDelay = `${delay}s`;
        
        // Color aleatorio
        const colors = ['var(--neon-blue)', 'var(--neon-purple)', 'var(--neon-pink)', 'var(--neon-green)'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        particle.style.boxShadow = `0 0 10px ${randomColor}`;
        
        container.appendChild(particle);
    }
}

// Efecto de máquina de escribir
function typeWriter() {
    const tagline = document.querySelector('.tagline');
    const text = tagline.textContent;
    tagline.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    setTimeout(type, 1000);
}

// Problema 1: Suma de tres valores
function calcularSuma() {
    const num1 = parseFloat(document.getElementById('num1').value) || 0;
    const num2 = parseFloat(document.getElementById('num2').value) || 0;
    const num3 = parseFloat(document.getElementById('num3').value) || 0;
    
    const suma = num1 + num2 + num3;
    
    const resultadoElement = document.getElementById('resultadoSuma');
    resultadoElement.innerHTML = `
        <div class="result-content">
            <i class="fas fa-plus"></i> La suma de <strong>${num1}</strong>, <strong>${num2}</strong> y <strong>${num3}</strong> es: 
            <br><span style="font-size: 1.5rem; color: var(--neon-blue);">${suma}</span>
        </div>
    `;
    resultadoElement.classList.add('has-result');
    
    // Efecto de confeti
    createConfetti(resultadoElement);
}

// Problema 2: Cuadrado de un número
function calcularCuadrado() {
    const numero = parseFloat(document.getElementById('numeroCuadrado').value);
    
    if (isNaN(numero)) {
        showError('resultadoCuadrado', 'Por favor, ingresa un número válido.');
        return;
    }
    
    const cuadrado = numero * numero;
    
    const resultadoElement = document.getElementById('resultadoCuadrado');
    resultadoElement.innerHTML = `
        <div class="result-content">
            <i class="fas fa-superscript"></i> El cuadrado de <strong>${numero}</strong> es: 
            <br><span style="font-size: 1.5rem; color: var(--neon-purple);">${cuadrado}</span>
        </div>
    `;
    resultadoElement.classList.add('has-result');
    
    createConfetti(resultadoElement);
}

// Problema 3: Promedio de calificaciones
function calcularPromedio() {
    const nombre = document.getElementById('nombreEstudiante').value.trim();
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);
    
    if (!nombre || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        showError('resultadoPromedio', 'Por favor, completa todos los campos con datos válidos.');
        return;
    }
    
    const promedio = (nota1 + nota2 + nota3) / 3;
    let emoji = '🎓';
    
    if (promedio >= 18) emoji = '🏆';
    else if (promedio >= 15) emoji = '👍';
    else if (promedio >= 12) emoji = '😊';
    else emoji = '📚';
    
    const resultadoElement = document.getElementById('resultadoPromedio');
    resultadoElement.innerHTML = `
        <div class="result-content">
            ${emoji} El promedio de <strong>${nombre}</strong> es: 
            <br><span style="font-size: 1.5rem; color: var(--neon-pink);">${promedio.toFixed(2)}</span> puntos
        </div>
    `;
    resultadoElement.classList.add('has-result');
    
    createConfetti(resultadoElement);
}

// Problema 4: Conversión de unidades
function convertirUnidades() {
    const metros = parseFloat(document.getElementById('metros').value);
    
    if (isNaN(metros)) {
        showError('resultadoConversion', 'Por favor, ingresa un número válido.');
        return;
    }
    
    const centimetros = metros * 100;
    const kilometros = metros / 1000;
    
    const formatoNumero = (num) => num.toLocaleString('es-ES');
    
    const resultadoElement = document.getElementById('resultadoConversion');
    resultadoElement.innerHTML = `
        <div class="result-content">
            <i class="fas fa-ruler"></i> <strong>${formatoNumero(metros)}</strong> metros equivalen a:
            <br>📏 <strong>${formatoNumero(centimetros)}</strong> centímetros
            <br>📐 <strong>${kilometros}</strong> kilómetros
        </div>
    `;
    resultadoElement.classList.add('has-result');
    
    createConfetti(resultadoElement);
}

// Problema 5: Comparación de dos valores
function compararValores() {
    const valor1 = parseFloat(document.getElementById('valor1').value);
    const valor2 = parseFloat(document.getElementById('valor2').value);
    
    if (isNaN(valor1) || isNaN(valor2)) {
        showError('resultadoComparacion', 'Por favor, ingresa dos números válidos.');
        return;
    }
    
    let mayor, menor;
    let emoji = '⚖️';
    
    if (valor1 > valor2) {
        mayor = valor1;
        menor = valor2;
        emoji = '⬆️';
    } else if (valor2 > valor1) {
        mayor = valor2;
        menor = valor1;
        emoji = '⬇️';
    } else {
        const resultadoElement = document.getElementById('resultadoComparacion');
        resultadoElement.innerHTML = `
            <div class="result-content">
                🤝 Ambos números son iguales: <strong>${valor1}</strong>
            </div>
        `;
        resultadoElement.classList.add('has-result');
        createConfetti(resultadoElement);
        return;
    }
    
    const diferencia = mayor - menor;
    
    const resultadoElement = document.getElementById('resultadoComparacion');
    resultadoElement.innerHTML = `
        <div class="result-content">
            ${emoji} Comparación:
            <br>📈 Mayor: <strong style="color: var(--neon-green);">${mayor}</strong>
            <br>📉 Menor: <strong style="color: var(--neon-pink);">${menor}</strong>
            <br>📊 Diferencia: <strong style="color: var(--neon-blue);">${diferencia}</strong>
        </div>
    `;
    resultadoElement.classList.add('has-result');
    
    createConfetti(resultadoElement);
}

// Función para mostrar errores
function showError(elementId, message) {
    const elemento = document.getElementById(elementId);
    elemento.innerHTML = `
        <div class="result-content" style="color: var(--neon-pink);">
            <i class="fas fa-exclamation-triangle"></i> ${message}
        </div>
    `;
    elemento.classList.add('has-result');
    
    // Efecto de vibración
    elemento.style.animation = 'shake 0.5s';
    setTimeout(() => {
        elemento.style.animation = '';
    }, 500);
}

// Efecto de confeti
function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#00f3ff', '#b967ff', '#ff2a6d', '#00ff88'];
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = `${rect.left + rect.width/2}px`;
        confetti.style.top = `${rect.top}px`;
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        function animate() {
            x += vx;
            y += vy;
            vy += 0.1; // gravedad
            opacity -= 0.02;
            
            confetti.style.transform = `translate(${x}px, ${y}px)`;
            confetti.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(confetti);
            }
        }
        
        animate();
    }
}

// Limpiar todos los campos
function clearAll() {
    // Limpiar inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
    
    // Limpiar resultados
    const resultados = document.querySelectorAll('.result-container');
    resultados.forEach(result => {
        result.innerHTML = `
            <div class="result-placeholder">
                <i class="fas fa-arrow-down"></i> Resultado aparecerá aquí
            </div>
        `;
        result.classList.remove('has-result');
    });
    
    // Efecto visual de limpieza
    document.body.style.animation = 'pulseClean 1s';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 1000);
}

// Añadir estilos de animación adicionales
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes pulseClean {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
    }
`;
document.head.appendChild(style);