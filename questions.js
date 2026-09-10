/**
 * Banco de Preguntas - Examen Integral de Ecografía Doppler
 * Especialización en Ecosonografía Diagnóstica
 * Docente: Dra. Jhalnie D´Elias
 */

const EXAM_CONFIG = {
    title: "Examen Integral de Ecografía Doppler",
    specialty: "Especialización en Ecosonografía Diagnóstica",
    teacher: "Dra. Jhalnie D´Elias",
    accessKey: "ECOFAST2410",
    totalMinutes: 30,                 // 30 minutos de tiempo total
    totalSeconds: 30 * 60,            // 1800 segundos
    timePerQuestionSeconds: 90,       // 30 minutos / 20 preguntas = 1 minuto 30 segundos (90s)
    totalPoints: 10,                  // Calificación en escala del 1 al 10
    pointsPerQuestion: 0.5,           // 20 preguntas x 0.5 ptos = 10 puntos totales
    minPassingScore: 6.0              // Aprobado con 6.0 / 10 o superior
};

const EXAM_QUESTIONS = [
    {
        id: 1,
        question: "¿Qué efecto físico es el principio fundamental que permite medir la velocidad de los eritrocitos en el ultrasonido Doppler?",
        options: [
            { id: "a", text: "Efecto piezoeléctrico" },
            { id: "b", text: "Efecto Doppler" },
            { id: "c", text: "Efecto de atenuación" },
            { id: "d", text: "Efecto de refracción" }
        ],
        correctAnswer: "b",
        explanation: "El efecto Doppler es el cambio aparente en la frecuencia de una onda emitida o reflejada por un objeto en movimiento relativo (los eritrocitos)."
    },
    {
        id: 2,
        question: "¿Cuál es el ángulo de incidencia ideal para obtener una medición precisa de la velocidad del flujo sanguíneo?",
        options: [
            { id: "a", text: "90 grados" },
            { id: "b", text: "45 grados o menos" },
            { id: "c", text: "180 grados" },
            { id: "d", text: "Cualquier ángulo es igual" }
        ],
        correctAnswer: "b",
        explanation: "Un ángulo de insonación menor o igual a 60° (idealmente entre 45° a 60° o menos, nunca 90°) minimiza el error coseno en el cálculo de velocidades."
    },
    {
        id: 3,
        question: "En el Doppler de miembros inferiores, el signo de \"presión proximal\" (compresión de la vena distal) se utiliza principalmente para evaluar:",
        options: [
            { id: "a", text: "Trombosis venosa profunda" },
            { id: "b", text: "Insuficiencia venosa superficial" },
            { id: "c", text: "Reflujo venoso" },
            { id: "d", text: "Estenosis arterial" }
        ],
        correctAnswer: "c",
        explanation: "Las maniobras de aumento y compresión distal/proximal evalúan la competencia valvular y la presencia de reflujo venoso patológico."
    },
    {
        id: 4,
        question: "¿Qué parámetro Doppler es esencial para el diagnóstico de estenosis carotídea significativa según los criterios de consenso?",
        options: [
            { id: "a", text: "Velocidad sistólica máxima (VSM)" },
            { id: "b", text: "Índice de pulsatilidad" },
            { id: "c", text: "Frecuencia cardíaca" },
            { id: "d", text: "Diámetro del vaso únicamente" }
        ],
        correctAnswer: "a",
        explanation: "La velocidad sistólica máxima (VSM / PSV) en la carótida interna es el criterio cuantitativo primario para graduar estenosis carotídea."
    },
    {
        id: 5,
        question: "¿Cuál es la característica Doppler de una arteria renal normal?",
        options: [
            { id: "a", text: "Alta resistencia con flujo ausente en diástole" },
            { id: "b", text: "Baja resistencia con flujo diastólico continuo" },
            { id: "c", text: "Resistencia invertida" },
            { id: "d", text: "Flujo turbulento constante" }
        ],
        correctAnswer: "b",
        explanation: "El parénquima renal es un lecho vascular de baja resistencia, por lo que su espectro normal presenta flujo continuo y abundante durante toda la diástole."
    },
    {
        id: 6,
        question: "En el estudio hepatoportal, la inversión del flujo en la vena porta se asocia comúnmente con:",
        options: [
            { id: "a", text: "Hipertensión portal severa" },
            { id: "b", text: "Hepatitis aguda" },
            { id: "c", text: "Colecistitis" },
            { id: "d", text: "Trombosis de la arteria hepática" }
        ],
        correctAnswer: "a",
        explanation: "El flujo hepatófugo (invertido, que se aleja del hígado) en la vena porta es signo patognomónico de hipertensión portal grave con derivaciones portosistémicas."
    },
    {
        id: 7,
        question: "¿Qué fenómeno ocurre cuando la velocidad del flujo excede la mitad de la frecuencia de repetición de pulsos (PRF)?",
        options: [
            { id: "a", text: "Aliasing" },
            { id: "b", text: "Reflejo acústico" },
            { id: "c", text: "Difracción" },
            { id: "d", text: "Sombra acústica" }
        ],
        correctAnswer: "a",
        explanation: "Al superar el límite de Nyquist (PRF/2), se produce el artefacto de aliasing o solapamiento espectral/color."
    },
    {
        id: 8,
        question: "En miembros superiores, el síndrome de robo de la subclavia se caracteriza por:",
        options: [
            { id: "a", text: "Flujo anterógrado en la arteria vertebral" },
            { id: "b", text: "Flujo invertido (retrógrado) en la arteria vertebral" },
            { id: "c", text: "Ausencia total de flujo en la carótida" },
            { id: "d", text: "Aumento de flujo en la arteria axilar" }
        ],
        correctAnswer: "b",
        explanation: "Ante la oclusión o estenosis proximal severa de la arteria subclavia, la arteria vertebral ipsilateral invierte su flujo (flujo retrógrado) para irrigar el brazo."
    },
    {
        id: 9,
        question: "¿Cuál es el principal factor que afecta la precisión del Doppler espectral en vasos profundos?",
        options: [
            { id: "a", text: "Frecuencia del transductor" },
            { id: "b", text: "Profundidad del vaso" },
            { id: "c", text: "Ganancia del receptor" },
            { id: "d", text: "Ambos a y b" }
        ],
        correctAnswer: "d",
        explanation: "A mayor profundidad y según la frecuencia de emisión, aumenta la atenuación del haz de ultrasonido y disminuye el límite de PRF alcanzable."
    },
    {
        id: 10,
        question: "¿Cuál es el hallazgo Doppler de una trombosis venosa profunda aguda?",
        options: [
            { id: "a", text: "Vena no compresible y ausencia de señal Doppler" },
            { id: "b", text: "Vena compresible con flujo aumentado" },
            { id: "c", text: "Flujo pulsátil en la vena" },
            { id: "d", text: "Aumento del calibre venoso con flujo normal" }
        ],
        correctAnswer: "a",
        explanation: "El criterio diagnóstico fundamental en TVP aguda es la pérdida de la compresibilidad venosa por la sonda ecográfica, asociada a ausencia de flujo Doppler color/espectral intraluminal."
    },
    {
        id: 11,
        question: "¿Qué mide el Índice de Resistencia (IR) de Pourcelot?",
        options: [
            { id: "a", text: "La elasticidad del vaso" },
            { id: "b", text: "La resistencia al flujo distal" },
            { id: "c", text: "El volumen sanguíneo total" },
            { id: "d", text: "La presión venosa central" }
        ],
        correctAnswer: "b",
        explanation: "El IR [(Picosistólico - Telediastólico) / Picosistólico] cuantifica la impedancia y resistencia vascular periférica o distal del lecho arterial explorado."
    },
    {
        id: 12,
        question: "¿Cómo se comporta el flujo de la arteria hepática en un paciente con trasplante hepático tras una trombosis de la misma?",
        options: [
            { id: "a", text: "Flujo de baja resistencia" },
            { id: "b", text: "Flujo parvus-tardus (pequeño y tardío)" },
            { id: "c", text: "Ausencia de flujo" },
            { id: "d", text: "Flujo venoso" }
        ],
        correctAnswer: "c",
        explanation: "La trombosis aguda de la arteria hepática en el injerto trasplantado se traduce ecográficamente en ausencia total de señal Doppler en el hilio hepático y ramas intrahepáticas."
    },
    {
        id: 13,
        question: "¿Qué efecto tiene aumentar la escala (escala de velocidad) en el modo Doppler?",
        options: [
            { id: "a", text: "Disminuye el riesgo de aliasing" },
            { id: "b", text: "Aumenta la sensibilidad a flujos lentos" },
            { id: "c", text: "Disminuye la resolución espacial" },
            { id: "d", text: "No tiene efecto" }
        ],
        correctAnswer: "a",
        explanation: "Aumentar la escala incrementa la PRF (Frecuencia de Repetición de Pulsos), elevando el límite de Nyquist y evitando o disminuyendo el aliasing."
    },
    {
        id: 14,
        question: "El flujo sanguíneo de una arteria periférica normal en reposo se define como:",
        options: [
            { id: "a", text: "Alta resistencia (trifásico)" },
            { id: "b", text: "Baja resistencia (monofásico)" },
            { id: "c", text: "Turbulento" },
            { id: "d", text: "Venoso" }
        ],
        correctAnswer: "a",
        explanation: "Las arterias periféricas musculares de extremidades en reposo presentan un patrón fisiológico de alta resistencia con morfología trifásica clásica."
    },
    {
        id: 15,
        question: "¿Qué evalúa el Doppler color en un aneurisma de aorta abdominal?",
        options: [
            { id: "a", text: "La presencia de trombo mural" },
            { id: "b", text: "El tamaño del aneurisma" },
            { id: "c", text: "La presencia de flujo turbulento o vórtices" },
            { id: "d", text: "Todas las anteriores" }
        ],
        correctAnswer: "d",
        explanation: "El Doppler color permite visualizar la luz residual circulante, la presencia y extensión del trombo mural no vascularizado, el calibre y los patrones de turbulencia/vórtices (signo del Yin-Yang)."
    },
    {
        id: 16,
        question: "¿Qué significa un flujo \"parvus-tardus\" en el Doppler renal?",
        options: [
            { id: "a", text: "Estenosis severa de la arteria renal principal" },
            { id: "b", text: "Normalidad absoluta" },
            { id: "c", text: "Trombosis de la vena renal" },
            { id: "d", text: "Insuficiencia renal crónica" }
        ],
        correctAnswer: "a",
        explanation: "El patrón parvus-tardus intra-renal (tiempo de aceleración prolongado y amplitud disminuida) es el signo indirecto clásico de estenosis severa proximal de la arteria renal principal."
    },
    {
        id: 17,
        question: "¿Cómo es el flujo normal de las venas hepáticas?",
        options: [
            { id: "a", text: "Continuo y monofásico" },
            { id: "b", text: "Pulsátil, dependiente del ciclo cardíaco" },
            { id: "c", text: "Turbulento" },
            { id: "d", text: "Ausente" }
        ],
        correctAnswer: "b",
        explanation: "Debido a su proximidad con la aurícula derecha, las venas suprahepáticas o hepáticas presentan fisiológicamente un flujo pulsátil trifásico o tetrafásico modulado por el ciclo cardíaco."
    },
    {
        id: 18,
        question: "¿Qué es el Doppler Power (Power Angio)?",
        options: [
            { id: "a", text: "Mide la dirección del flujo" },
            { id: "b", text: "Mide la amplitud de la señal Doppler (energía), no la velocidad" },
            { id: "c", text: "Es lo mismo que el Doppler Color" },
            { id: "d", text: "Solo mide flujos arteriales" }
        ],
        correctAnswer: "b",
        explanation: "El Doppler de potencia (Power Doppler / Angio) codifica la densidad integrada y amplitud de la señal (energía de eritrocitos), logrando gran sensibilidad para flujos lentos sin depender del ángulo ni informar dirección."
    },
    {
        id: 19,
        question: "En el espectro Doppler de una fístula arteriovenosa (FAV), ¿qué se observa comúnmente en la vena de drenaje?",
        options: [
            { id: "a", text: "Flujo venoso normal (fásico)" },
            { id: "b", text: "Flujo arterializado (pulsátil de alta velocidad)" },
            { id: "c", text: "Ausencia total de flujo" },
            { id: "d", text: "Flujo de baja resistencia" }
        ],
        correctAnswer: "b",
        explanation: "La vena eferente o de drenaje recibe directamente el gradiente de presión arterial, por lo que su flujo se arterializa, haciéndose marcadamente pulsátil, turbulento y de alta velocidad con baja resistencia."
    },
    {
        id: 20,
        question: "¿Qué transductor es generalmente el más adecuado para realizar un Doppler de carótidas en el cuello?",
        options: [
            { id: "a", text: "Transductor convexo (baja frecuencia)" },
            { id: "b", text: "Transductor lineal (alta frecuencia)" },
            { id: "c", text: "Transductor sectorial cardíaco" },
            { id: "d", text: "Cualquiera sirve igual" }
        ],
        correctAnswer: "b",
        explanation: "Las carótidas son estructuras vasculares superficiales del cuello, por lo que el transductor lineal de alta frecuencia (7 a 12 MHz o superior) ofrece la resolución axial y lateral óptima para su valoración."
    }
];
