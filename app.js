// BANCO DE DATOS ROBUSTO Y AMPLIADO CON ENFOQUE DEL LIBRO DE CÁLCULO
const challenges = {
    1: {
        levelName: "Nivel 1: Básico (Análisis Riguroso de Límites Laterales)",
        statement: "Sea una función analítica tal que $\\lim_{x \\to c^-} f(x) = L_1$ y $\\lim_{x \\to c^+} f(x) = L_2$. Si analíticamente mediante tablas de aproximación determinamos que para $c=2$, $L_1 = 4$ y $L_2 = 4.001$, ¿existe formalmente el límite bilateral según el Teorema de Existencia Unívoca? Justifica basándote en la igualdad estricta.",
        correctValue: "no existe",
        hints: [
            "Revisa el teorema de existencia unívoca en la sección 1: los límites por izquierda y derecha deben ser exactamente iguales.",
            "Analiza si la diferencia mínima entre $4$ y $4.001$ rompe el criterio de igualdad estricta en los números reales.",
            "Si $L_1 \\neq L_2$, entonces el límite bilateral de la función evaluada simple y llanamente no existe."
        ],
        validateKeywords: ["diferentes", "iguales", "laterales", "no existe", "teorema", "coinciden"]
    },
    2: {
        levelName: "Nivel 2: Intermedio (Remoción de Discontinuidades Evitables)",
        statement: "Dada la función racional $f(x) = \\frac{x^2 - 9}{x - 3}$, sabemos que presenta una discontinuidad en el punto singular $x = 3$ puesto que $3 \\notin \\text{Dom}(f)$. Encuentra el valor límite analítico mediante factorización de cancelación e indica qué tipo específico de discontinuidad presenta.",
        correctValue: "evitable",
        hints: [
            "Primero factoriza la diferencia de cuadrados en el numerador para obtener el límite: $\\lim_{x \\to 3} (x+3) = 6$.",
            "Puesto que el límite bilateral sí existe y es un número real ($L=6$), la discontinuidad cumple la definición exacta de una categoría removible.",
            "Escribe si es 'evitable' o 'inevitable' según la clasificación teórica del libro."
        ],
        validateKeywords: ["evitable", "removible", "factorizacion", "cancelar", "existe el limite", "6"]
    },
    3: {
        levelName: "Nivel 3: Avanzado (Continuidad de Funciones de Criterio Dividido o por Partes)",
        statement: "Analiza rigurosamente las condiciones de continuidad para la siguiente función por partes:<br> $f(x) = \\begin{cases} kx + 2 & \\text{si } x \\le 3 \\\\ x^2 - 1 & \\text{si } x > 3 \\end{cases}$<br> Determina matemática y formalmente el valor de la constante real $k$ para garantizar que el criterio de concordancia se cumpla en toda la recta real y la función no posea un salto.",
        correctValue: "2",
        hints: [
            "Condición 2 de continuidad: El límite por la izquierda $\\lim_{x \\to 3^-}(kx+2) = 3k+2$ debe ser igual al límite por la derecha $\\lim_{x \\to 3^+}(x^2-1) = 3^2-1 = 8$.",
            "Establece la ecuación algebraica de equilibrio analítico: $3k + 2 = 8$.",
            "Despeja la constante de continuidad: $3k = 6$, por lo tanto, calcula el valor lineal de $k$."
        ],
        validateKeywords: ["igualar", "laterales", "concordancia", "despejar", "continua", "izquierda", "derecha"]
    },
    4: {
        levelName: "Nivel 4: Retiro de Apoyo (Criterio de Discontinuidades Asintóticas Esenciales)",
        statement: "<strong>Reto de Autonomía Absoluta:</strong> Considera el comportamiento de la función racional canónica $f(x) = \\frac{1}{x-2}$ cuando las aproximaciones laterales tienden a $c = 2$. Clasifica de forma analítica y precisa el tipo de discontinuidad e indica si es evitable, inevitable de salto finito o inevitable de salto infinito. (Nota: En este nivel resolutivo el andamiaje del tutor está desactivado).",
        correctValue: "inevitable de salto infinito",
        hints: ["El andamiaje deductivo del tutor socrático está desactivado en este módulo final para promover el desarrollo de tu autonomía matemática."],
        validateKeywords: ["infinito", "asintotica", "inevitable", "asintota", "salto infinito"]
    }
};

// ESTADO GLOBAL DE LA APLICACIÓN
let currentLevel = 1;
let currentAttempts = 0;
const feedbackRecords = [];

// ELEMENTOS DEL DOM
const rangeX = document.getElementById('range-x');
const currentXVal = document.getElementById('current-x-val');
const numericTableBody = document.getElementById('numeric-table-body');
const dynamicPoint = document.getElementById('dynamic-point');

const challengeStatement = document.getElementById('challenge-statement');
const challengeBadge = document.getElementById('challenge-badge');
const userNumericAns = document.getElementById('user-numeric-ans');
const userArgument = document.getElementById('user-argument');
const btnSubmitChallenge = document.getElementById('btn-submit-challenge');

const iaResponseText = document.getElementById('ia-response-text');
const iaHintsContainer = document.getElementById('ia-hints-container');
const hintText = document.getElementById('hint-text');

// FUNCIÓN AUXILIAR PARA REPROCESAR MATHJAX EN ELEMENTOS DINÁMICOS
function typesetMath(element) {
    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([element]).catch((err) => console.log(err));
    }
}

// 1. LABORATORIO DE REPRESENTACIONES COORDINADAS
function updateRepresentationLab(xVal) {
    currentXVal.textContent = `x = ${xVal.toFixed(2)}`;
    
    dynamicPoint.style.display = "block";
    const startXPixel = 40; 
    const endXPixel = 240;  
    const ratio = (xVal - 1.0) / 2.0;
    const currentXPixel = startXPixel + ratio * (endXPixel - startXPixel);
    const currentYPixel = 140 - ratio * 100; 

    dynamicPoint.setAttribute('cx', currentXPixel);
    dynamicPoint.setAttribute('cy', currentYPixel);

    const pointsAround = [1.9, 1.99, 1.999, 2.0, 2.001, 2.01, 2.1];
    numericTableBody.innerHTML = '';
    
    pointsAround.forEach(p => {
        const tr = document.createElement('tr');
        const tdX = document.createElement('td');
        const tdFx = document.createElement('td');
        
        tdX.textContent = p.toFixed(3);
        if (p === 2.0) {
            tdFx.textContent = "Indefinido (0/0)";
            tdFx.style.color = "var(--accent-error)";
            tdFx.style.fontWeight = "bold";
        } else {
            const yVal = p + 2;
            tdFx.textContent = yVal.toFixed(3);
        }
        
        if (Math.abs(p - xVal) < 0.09) {
            tr.style.backgroundColor = "#c6f6d5";
        }
        
        tr.appendChild(tdX);
        tr.appendChild(tdFx);
        numericTableBody.appendChild(tr);
    });
}

// 2. CONTROLADOR DE CAMBIO DE NIVELES (TABS)
function loadChallenge(level) {
    currentLevel = level;
    currentAttempts = 0;
    const data = challenges[level];
    
    challengeBadge.textContent = data.levelName;
    challengeStatement.innerHTML = data.statement;
    
    userNumericAns.value = '';
    userArgument.value = '';
    iaHintsContainer.style.display = "none";
    
    if(level === 4) {
        iaResponseText.textContent = "Módulo de Rigor Analítico Autónomo Activado. Demuestra el dominio formal sobre el teorema clásico de límites infinitos y asíntotas verticales.";
    } else {
        iaResponseText.textContent = `¡Saludos! He dispuesto las condiciones para el estudio del ${data.levelName}. Por favor, ingresa tu conclusión sintética y asocia tu argumentación formal fundamentada en los teoremas de cálculo expuestos.`;
    }

    typesetMath(challengeStatement);
    typesetMath(iaResponseText);
}

// 3. MOTOR SOCRÁTICO DE IA GENERATIVA SIMULADA (ENFOQUE ADAPTATIVO RIGUROSO)
function processIAReview() {
    const numericAns = userNumericAns.value.trim().toLowerCase();
    const argument = userArgument.value.trim().toLowerCase();
    const currentData = challenges[currentLevel];
    
    if(!numericAns || !argument) {
        iaResponseText.textContent = "Advertencia formal: Ambos campos analíticos de la plataforma constructivista requieren completitud antes del escaneo.";
        return;
    }

    currentAttempts++;

    const isNumericCorrect = argument.includes(currentData.correctValue) || numericAns.includes(currentData.correctValue);
    
    let keywordHits = 0;
    currentData.validateKeywords.forEach(kw => {
        if(argument.includes(kw)) keywordHits++;
    });

    if (isNumericCorrect && keywordHits >= 2) {
        iaResponseText.textContent = `🎉 ¡Criterio Validado con Éxito Académico! Has coordinado correctamente la representación verbal con las propiedades axiomáticas de los límites y la continuidad. Tu análisis cumple las directrices formales del curso.`;
        iaResponseText.style.color = "var(--accent-success)";
        iaHintsContainer.style.display = "none";
    } else if (isNumericCorrect && keywordHits < 2) {
        iaResponseText.textContent = `Tu conclusión final coincide con la clave de corrección, sin embargo, tu justificación carece del rigor algebraico esperado. Es imperativo que profundices incorporando conceptos explícitos de límites laterales o teoremas de clasificación de discontinuidades.`;
        iaResponseText.style.color = "var(--text-main)";
        provideHint(currentData, currentAttempts);
    } else {
        iaResponseText.style.color = "var(--accent-error)";
        if(currentLevel === 4) {
            iaResponseText.textContent = "Inconsistencia detectada en la clasificación formal. Recuerda evaluar los límites por la izquierda y derecha cuando el denominador se anula.";
        } else {
            iaResponseText.textContent = `Hipótesis rechazada por el modelo socrático. Tu propuesta presenta lagunas en el rigor deductivo o procedimental. Analiza con cuidado las guías de andamiaje progresivo provistas.`;
            provideHint(currentData, currentAttempts);
        }
    }

    typesetMath(iaResponseText);
}

function provideHint(data, attempts) {
    if(currentLevel === 4) return; // Retiro completo de apoyo
    iaHintsContainer.style.display = "block";
    if (attempts === 1) {
        hintText.innerHTML = `<strong>Pista de Nivelación I:</strong> ${data.hints[0]}`;
    } else if (attempts === 2) {
        hintText.innerHTML = `<strong>Pista de Nivelación II:</strong> ${data.hints[1]}`;
    } else {
        hintText.innerHTML = `<strong>Compilación Metodológica Total:</strong><br>${data.hints.join("<br><br>")}`;
    }
    typesetMath(hintText);
}

// 4. COEVALUACIÓN DE PARES
function savePeerFeedback() {
    const peerName = document.getElementById('peer-name').value.trim();
    const perceivedLearning = document.getElementById('perceived-learning').value;
    const peerComments = document.getElementById('peer-comments').value.trim();
    const feedbackList = document.getElementById('feedback-list');

    if(!peerName || !perceivedLearning || !peerComments) {
        alert("Por favor, rellene las métricas cualitativas.");
        return;
    }

    const record = { peerName, perceivedLearning, peerComments, date: new Date().toLocaleTimeString() };
    feedbackRecords.push(record);

    if(feedbackRecords.length === 1) feedbackList.innerHTML = ''; 

    const li = document.createElement('li');
    li.innerHTML = `<strong>Evaluador Académico:</strong> ${record.peerName} <br><strong>Métrica Percibida:</strong> ${record.perceivedLearning.toUpperCase()} <br> <em>"${record.peerComments}"</em>`;
    feedbackList.appendChild(li);

    document.getElementById('feedback-form').reset();
}

// BINDING DE EVENTOS
document.addEventListener("DOMContentLoaded", () => {
    updateRepresentationLab(1.0);
    loadChallenge(1);

    rangeX.addEventListener('input', (e) => {
        updateRepresentationLab(parseFloat(e.target.value));
    });

    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            loadChallenge(parseInt(e.target.getAttribute('data-level')));
        });
    });

    btnSubmitChallenge.addEventListener('click', processIAReview);
    document.getElementById('btn-save-feedback').addEventListener('click', savePeerFeedback);
});