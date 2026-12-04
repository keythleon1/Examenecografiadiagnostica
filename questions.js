/**
 * Banco de Preguntas - Ecosonografía Abdominal, Ocular, Cardíaca, Pediátrica y Pulmonar
 * Especialización en Ecosonografía Diagnóstica
 * Docente: Dra. Jhalnie D´Elias
 */

const EXAM_CONFIG = {
    title: "Ecosonografía Abdominal, Ocular, Cardíaca, Pediátrica y Pulmonar",
    specialty: "Especialización en Ecosonografía Diagnóstica",
    teacher: "Dra. Jhalnie D´Elias",
    accessKey: "ECOFAST2410",
    totalMinutes: 45,                 // 45 minutos de tiempo total
    totalSeconds: 45 * 60,            // 2700 segundos
    timePerQuestionSeconds: 90,       // 45 minutos / 30 preguntas = 1 minuto 30 segundos (90s)
    totalPoints: 10,                  // Calificación en escala del 1 al 10
    pointsPerQuestion: 10 / 30,       // 30 preguntas x (1/3) pto = 10 puntos totales
    minPassingScore: 6.0              // Aprobado con 6.0 / 10 o superior (18 aciertos)
};

const EXAM_QUESTIONS = [
    // BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA
    {
        id: 1,
        block: "BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA",
        question: "En un paciente pediátrico con dolor abdominal agudo, el hallazgo ecográfico del «signo de la diana» o «escarapela» en el plano transversal intestinal es característico de:",
        options: [
            { id: "a", text: "Colelitiasis no complicada" },
            { id: "b", text: "Invaginación intestinal" },
            { id: "c", text: "Quiste renal simple" },
            { id: "d", text: "Hiperplasia nodular focal hepática" }
        ],
        correctAnswer: "b",
        explanation: "En el corte transversal, la invaginación intestinal muestra anillos concéntricos alternantes hiperecogénicos e hipoecogénicos (asas intususceptada e intususceptora), generando el clásico signo de la diana o escarapela."
    },
    {
        id: 2,
        block: "BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA",
        question: "Dentro de la clasificación de los bezoares, ¿cómo se denomina aquel compuesto principalmente por cabello ingerido?",
        options: [
            { id: "a", text: "Fitobezoar" },
            { id: "b", text: "Lactobezoar" },
            { id: "c", text: "Tricobezoar" },
            { id: "d", text: "Farmacobezoar" }
        ],
        correctAnswer: "c",
        explanation: "El tricobezoar está formado por acumulación de cabello ingerido (frecuente en pacientes con tricotilomanía y tricofagia), a diferencia de los fitobezoares (fibras vegetales), lactobezoares (leche) o farmacobezoares (fármacos)."
    },
    {
        id: 3,
        block: "BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA",
        question: "¿Cuál es el hallazgo ecográfico más característico de un bezoar intraluminal en el tracto gastrointestinal?",
        options: [
            { id: "a", text: "Una banda o masa intraluminal hiperecogénica con intensa sombra acústica posterior limpia" },
            { id: "b", text: "Una lesión completamente anecoica con marcado refuerzo acústico posterior" },
            { id: "c", text: "Una masa vascularizada con flujo Doppler color turbulento en su centro" },
            { id: "d", text: "Un engrosamiento aislado de la cápsula esplénica sin sombra acústica" }
        ],
        correctAnswer: "a",
        explanation: "Los bezoares intraluminales atrapan aire y material compacto en su intersticio, produciendo un arco o banda superficial fuertemente ecogénica con marcada sombra acústica posterior limpia que oculta su pared profunda."
    },
    {
        id: 4,
        block: "BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA",
        question: "El divertículo de Meckel es una anomalía congénita del intestino delgado que se origina por la obliteración incompleta del:",
        options: [
            { id: "a", text: "Conducto arterioso" },
            { id: "b", text: "Uraco" },
            { id: "c", text: "Conducto de Müller" },
            { id: "d", text: "Conducto onfalomesentérico (vitelino)" }
        ],
        correctAnswer: "d",
        explanation: "El divertículo de Meckel resulta de la persistencia parcial del extremo proximal del conducto onfalomesentérico (vitelino) en el borde antimesentérico del íleon distal."
    },
    {
        id: 5,
        block: "BLOQUE I. ECOGRAFÍA ABDOMINAL Y PATOLOGÍA DIGESTIVA",
        question: "En la anatomía topográfica ecográfica del abdomen superior, ¿qué estructura vascular constituye la principal referencia anatómica posterior al cuerpo y cuello del páncreas en un corte transversal?",
        options: [
            { id: "a", text: "Arteria femoral común" },
            { id: "b", text: "Vena esplénica y su confluencia esplenoportal" },
            { id: "c", text: "Vena yugular interna" },
            { id: "d", text: "Arteria iliaca externa" }
        ],
        correctAnswer: "b",
        explanation: "La vena esplénica discurre inmediatamente posterior al cuerpo y cola pancreáticos hasta unirse con la vena mesentérica superior en la confluencia esplenoportal (detrás del cuello del páncreas), siendo el hito anatómico clave para localizarlo."
    },

    // BLOQUE II. ECOGRAFÍA OCULAR
    {
        id: 6,
        block: "BLOQUE II. ECOGRAFÍA OCULAR",
        question: "¿Qué tipo de transductor es el más adecuado para realizar una ecografía ocular en modo B en el servicio de urgencias?",
        options: [
            { id: "a", text: "Transductor convexo de baja frecuencia (2–5 MHz)" },
            { id: "b", text: "Transductor endocavitario" },
            { id: "c", text: "Transductor lineal de alta frecuencia (7,5–15 MHz)" },
            { id: "d", text: "Transductor sectorial cardíaco de 1–2 MHz" }
        ],
        correctAnswer: "c",
        explanation: "Al ser el globo ocular una estructura superficial llena de líquido, el transductor lineal de alta frecuencia (7,5–15 MHz) ofrece óptima resolución espacial para las cámaras oculares, retina y nervio óptico."
    },
    {
        id: 7,
        block: "BLOQUE II. ECOGRAFÍA OCULAR",
        question: "Para evaluar signos indirectos de hipertensión intracraneal mediante ecografía ocular, ¿a qué distancia por detrás de la papila óptica (globo ocular) se mide habitualmente el diámetro de la vaina del nervio óptico?",
        options: [
            { id: "a", text: "A 3 mm" },
            { id: "b", text: "A 1 mm" },
            { id: "c", text: "A 10 mm" },
            { id: "d", text: "A 15 mm" }
        ],
        correctAnswer: "a",
        explanation: "La medición estandarizada del diámetro de la vaina del nervio óptico (DVNO) se realiza de forma perpendicular a su eje exactamente a 3 mm por detrás del globo ocular (lámina cribosa/papila), zona de máxima distensibilidad."
    },
    {
        id: 8,
        block: "BLOQUE II. ECOGRAFÍA OCULAR",
        question: "¿Qué hallazgo ecográfico permite diferenciar un desprendimiento de retina de un desprendimiento de vítreo posterior?",
        options: [
            { id: "a", text: "El desprendimiento de retina cruza libremente sobre el disco óptico sin fijarse a él" },
            { id: "b", text: "El desprendimiento de retina desaparece por completo al aumentar la ganancia" },
            { id: "c", text: "El desprendimiento de retina se localiza exclusivamente en la cámara anterior" },
            { id: "d", text: "En el desprendimiento de retina, la membrana ecogénica permanece anclada al disco óptico (papila)" }
        ],
        correctAnswer: "d",
        explanation: "La retina está anatómicamente fijada en la papila óptica y en la ora serrata; por ello, una retina desprendida permanece adherida al disco óptico (aspecto en V), mientras que el vítreo posterior desprendido flota y cruza sobre la papila."
    },
    {
        id: 9,
        block: "BLOQUE II. ECOGRAFÍA OCULAR",
        question: "En el modo B de la ecografía ocular, ¿cómo suele manifestarse una hemorragia vítrea reciente?",
        options: [
            { id: "a", text: "Como una calcificación fija en el borde anterior del cristalino" },
            { id: "b", text: "Como ecos puntiformes o membranoides móviles en la cavidad vítrea que se desplazan con el movimiento ocular" },
            { id: "c", text: "Como una ausencia total de ecos en el segmento posterior" },
            { id: "d", text: "Como un engrosamiento simétrico exclusivo de la córnea" }
        ],
        correctAnswer: "b",
        explanation: "La hemorragia vítrea aguda o reciente se visualiza como múltiples ecos móviles de baja a mediana ecogenicidad en la cámara vítrea que muestran movimiento en «remolino» (after-movement) tras las sacudidas oculares."
    },
    {
        id: 10,
        block: "BLOQUE II. ECOGRAFÍA OCULAR",
        question: "Ante la sospecha clínica de ruptura o perforación abierta del globo ocular, ¿cuál es la conducta adecuada con respecto al examen ecográfico?",
        options: [
            { id: "a", text: "Aplicar presión firme con el transductor para eliminar el aire palpebral" },
            { id: "b", text: "Utilizar exclusivamente Doppler pulsado de máxima potencia acústica" },
            { id: "c", text: "Evitar la compresión sobre el globo ocular o diferir el estudio ante sospecha franca de globo abierto" },
            { id: "d", text: "Administrar contraste intravenoso antes de apoyar el transductor" }
        ],
        correctAnswer: "c",
        explanation: "La compresión mecánica sobre un globo ocular perforado puede provocar extrusión del contenido intraocular y agravar la lesión; ante sospecha franca de trauma ocular abierto, la ecografía por contacto está contraindicada."
    },

    // BLOQUE III. ECOGRAFÍA CARDÍACA
    {
        id: 11,
        block: "BLOQUE III. ECOGRAFÍA CARDÍACA",
        question: "Además de la ventana paraesternal, ¿cuál de las siguientes corresponde a una ventana acústica estándar en ecocardiografía transtorácica?",
        options: [
            { id: "a", text: "Ventana apical" },
            { id: "b", text: "Ventana transfontanelar" },
            { id: "c", text: "Ventana poplítea" },
            { id: "d", text: "Ventana inguinal" }
        ],
        correctAnswer: "a",
        explanation: "Las cuatro ventanas acústicas estándar de la ecocardiografía transtorácica son la paraesternal, la apical, la subcostal (subxifoidea) y la supraesternal."
    },
    {
        id: 12,
        block: "BLOQUE III. ECOGRAFÍA CARDÍACA",
        question: "En presencia de un derrame pericárdico, ¿qué hallazgo ecocardiográfico sugiere fuertemente taponamiento cardíaco?",
        options: [
            { id: "a", text: "Aumento del grosor de la pleura parietal sin alteración valvular" },
            { id: "b", text: "Dilatación masiva del ventrículo izquierdo en sístole" },
            { id: "c", text: "Ausencia de flujo venoso en la vena porta" },
            { id: "d", text: "Colapso diastólico de las cavidades derechas (aurícula y/o ventrículo derecho)" }
        ],
        correctAnswer: "d",
        explanation: "Cuando la presión intrapericárdica supera las presiones de llenado de las cámaras de baja presión, se produce colapso sistólico/diastólico temprano de la aurícula derecha y colapso diastólico del ventrículo derecho."
    },
    {
        id: 13,
        block: "BLOQUE III. ECOGRAFÍA CARDÍACA",
        question: "En el plano paraesternal eje largo, ¿qué hallazgo morfológico clásico puede observarse en la valva anterior mitral en pacientes con estenosis mitral reumática?",
        options: [
            { id: "a", text: "Prolapso completo hacia la aurícula derecha" },
            { id: "b", text: "Apertura restringida en cúpula («en palo de hockey») durante la diástole" },
            { id: "c", text: "Desaparición completa del tracto de salida del ventrículo izquierdo" },
            { id: "d", text: "Ausencia total de engrosamiento o calcificación valvular" }
        ],
        correctAnswer: "b",
        explanation: "La fusión comisural reumática limita la excursión de las puntas de las valvas mientras el cuerpo de la valva anterior se abomba hacia el tracto de salida en diástole, adoptando la clásica configuración en cúpula o «palo de hockey»."
    },
    {
        id: 14,
        block: "BLOQUE III. ECOGRAFÍA CARDÍACA",
        question: "¿Cuál es una aplicación frecuente de la ventana subcostal (subxifoidea) en la ecografía cardíaca focalizada de urgencias?",
        options: [
            { id: "a", text: "Medir la longitud axial del globo ocular" },
            { id: "b", text: "Calcular el ángulo alfa del techo acetabular" },
            { id: "c", text: "Evaluar la presencia de derrame pericárdico y el diámetro/colapsabilidad de la vena cava inferior" },
            { id: "d", text: "Valorar la matriz germinal periventricular" }
        ],
        correctAnswer: "c",
        explanation: "La ventana subcostal permite evaluar globalmente las cuatro cámaras cardíacas en busca de derrame pericárdico y valorar el diámetro y colapsabilidad respiratoria de la vena cava inferior para estimar la presión venosa central."
    },
    {
        id: 15,
        block: "BLOQUE III. ECOGRAFÍA CARDÍACA",
        question: "En el plano paraesternal eje largo, ¿qué estructura anatómica sirve como referencia clave para diferenciar un derrame pericárdico de un derrame pleural izquierdo?",
        options: [
            { id: "a", text: "La aorta torácica descendente (el derrame pericárdico se sitúa anterior a ella y el pleural, posterior)" },
            { id: "b", text: "La arteria mesentérica superior" },
            { id: "c", text: "La vena renal izquierda" },
            { id: "d", text: "El tronco celíaco" }
        ],
        correctAnswer: "a",
        explanation: "En el plano paraesternal eje largo, el saco pericárdico se detiene por delante de la aorta torácica descendente, por lo que el líquido anterior a la aorta es pericárdico y el que se extiende posterior a ella es pleural izquierdo."
    },

    // BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA
    {
        id: 16,
        block: "BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA",
        question: "Además de la fontanela anterior, ¿qué otra ventana acústica se emplea en la ecografía transfontanelar para visualizar con mayor detalle la fosa posterior y el cerebelo?",
        options: [
            { id: "a", text: "Sínfisis púbica" },
            { id: "b", text: "Fontanela mastoidea (posterolateral)" },
            { id: "c", text: "Espacio intercostal inferior" },
            { id: "d", text: "Fosa cubital" }
        ],
        correctAnswer: "b",
        explanation: "La fontanela mastoidea (posterolateral) proporciona una ventana acústica cercana y directa a la fosa posterior, permitiendo visualizar con alta resolución el cerebelo, la cisterna magna, el cuarto ventrículo y el tronco encefálico."
    },
    {
        id: 17,
        block: "BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA",
        question: "En la clasificación de la hemorragia de la matriz germinal del recién nacido prematuro, ¿a qué corresponde el grado I?",
        options: [
            { id: "a", text: "Hemorragia intraventricular extensa con dilatación ventricular aguda" },
            { id: "b", text: "Infarto hemorrágico periventricular en el parénquima cerebral" },
            { id: "c", text: "Hemorragia confinada exclusivamente a la matriz germinal (surco caudotalámico), sin extensión intraventricular" },
            { id: "d", text: "Hemorragia localizada únicamente en el espacio epidural" }
        ],
        correctAnswer: "c",
        explanation: "Según la clasificación de Papile/Volpe, la hemorragia grado I está limitada únicamente a la matriz germinal subependimaria en el surco caudotalámico sin sangre en el lumen ventricular."
    },
    {
        id: 18,
        block: "BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA",
        question: "¿Cuáles son los dos planos de exploración fundamentales a través de la fontanela anterior en la ecografía cerebral neonatal?",
        options: [
            { id: "a", text: "Planos coronales y planos sagitales (y parasagitales)" },
            { id: "b", text: "Planos exclusivamente axiales transabdominales" },
            { id: "c", text: "Planos oblicuos costodiafragmáticos" },
            { id: "d", text: "Planos longitudinales femorales" }
        ],
        correctAnswer: "a",
        explanation: "A través de la fontanela anterior se realizan barridos sistemáticos en cortes coronales (de anterior a posterior) y en planos sagital medio y parasagitales derecho e izquierdo."
    },
    {
        id: 19,
        block: "BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA",
        question: "¿Cuál es el hallazgo ecográfico principal que orienta al diagnóstico de hidrocefalia mediante ecografía transfontanelar?",
        options: [
            { id: "a", text: "Calcificación difusa del cuerpo calloso" },
            { id: "b", text: "Colapso completo de las astas frontales con disminución del líquido cefalorraquídeo" },
            { id: "c", text: "Presencia de líneas A en la corteza parietal" },
            { id: "d", text: "Dilatación del sistema ventricular (astas frontales, cuerpo ventricular y/o tercer ventrículo)" }
        ],
        correctAnswer: "d",
        explanation: "La hidrocefalia se manifiesta por aumento patológico del tamaño de las cavidades ventriculares (redondeamiento y dilatación de astas frontales, cuerpo, astas occipitales/temporales y tercer ventrículo según la etiología)."
    },
    {
        id: 20,
        block: "BLOQUE IV. ECOGRAFÍA TRANSFONTANELAR PEDIÁTRICA",
        question: "En los planos coronales y sagitales medios de una ecografía transfontanelar normal, ¿qué estructura comisural se identifica por encima de los ventrículos laterales uniendo ambos hemisferios cerebrales?",
        options: [
            { id: "a", text: "Ligamento falciforme" },
            { id: "b", text: "Cuerpo calloso" },
            { id: "c", text: "Cápsula de Glisson" },
            { id: "d", text: "Septo interventricular" }
        ],
        correctAnswer: "b",
        explanation: "El cuerpo calloso es la principal comisura interhemisférica; en el plano sagital medio se observa como una banda curvilínea hipoecoica delimitada por dos líneas ecogénicas arqueadas superiormente sobre el cavum del septo pelúcido y los ventrículos laterales."
    },

    // BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA
    {
        id: 21,
        block: "BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA",
        question: "En el método de Graf para la evaluación de la displasia del desarrollo de la cadera, ¿qué parámetro anatómico cuantifica el ángulo alfa (α)?",
        options: [
            { id: "a", text: "La profundidad y cobertura ósea del techo acetabular" },
            { id: "b", text: "El espesor del cartílago articular de la rodilla" },
            { id: "c", text: "La longitud total de la diáfisis femoral" },
            { id: "d", text: "El diámetro transversal del músculo psoas" }
        ],
        correctAnswer: "a",
        explanation: "En el método de Graf, el ángulo alfa se forma entre la línea basal (ilíaca) y la línea del techo óseo acetabular, cuantificando la inclinación y profundidad de la cobertura ósea del acetábulo."
    },
    {
        id: 22,
        block: "BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA",
        question: "Según la clasificación de Graf, una cadera tipo I (madura y normal) se define por presentar un ángulo alfa (α):",
        options: [
            { id: "a", text: "Menor de 43°" },
            { id: "b", text: "Entre 43° y 49°" },
            { id: "c", text: "Mayor o igual a 60°" },
            { id: "d", text: "Siempre menor de 50°" }
        ],
        correctAnswer: "c",
        explanation: "Una cadera Graf tipo I corresponde a una cadera madura y bien formada con techo óseo adecuado, definida por un ángulo alfa ≥ 60° (con ángulo beta < 55° en Ia o > 55° en Ib)."
    },
    {
        id: 23,
        block: "BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA",
        question: "¿Cuál es el hallazgo ecográfico característico en un paciente pediátrico con sinovitis transitoria de cadera?",
        options: [
            { id: "a", text: "Fractura conminuta del trocánter mayor" },
            { id: "b", text: "Ausencia congénita completa de la cabeza femoral" },
            { id: "c", text: "Calcificación difusa del labrum cartilaginoso" },
            { id: "d", text: "Derrame articular en el receso anterior de la cápsula con distensión capsular" }
        ],
        correctAnswer: "d",
        explanation: "La sinovitis transitoria se caracteriza ecográficamente por acumulación de líquido anecoico o levemente ecogénico en el receso sinovial anterior de la cadera, desplazando anteriormente la cápsula articular convexa."
    },
    {
        id: 24,
        block: "BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA",
        question: "Al realizar el estudio comparativo bilateral de caderas ante sospecha de sinovitis transitoria, ¿qué criterio ecográfico apoya la presencia de derrame articular significativo?",
        options: [
            { id: "a", text: "Disminución del calibre de la arteria femoral común" },
            { id: "b", text: "Distancia cuello femoral–cápsula anterior mayor de 5 mm o diferencia mayor de 2 mm respecto a la cadera contralateral sana" },
            { id: "c", text: "Presencia de sombra acústica limpia en la articulación coxofemoral" },
            { id: "d", text: "Ángulo alfa superior a 60° en un lactante sano" }
        ],
        correctAnswer: "b",
        explanation: "En el corte longitudinal anterior oblicuo sobre el cuello femoral, una distancia entre la cortical anterior del cuello femoral y el margen interno de la cápsula > 5 mm (o una asimetría > 2 mm frente al lado sano) confirma derrame significativo."
    },
    {
        id: 25,
        block: "BLOQUE V. ECOGRAFÍA DE CADERA PEDIÁTRICA",
        question: "¿Por qué la ecografía es el método de imagen de elección frente a la radiografía simple para el cribado de displasia del desarrollo de la cadera en los primeros meses de vida?",
        options: [
            { id: "a", text: "Porque la cabeza femoral y gran parte del acetábulo son predominantemente cartilaginosos y aún no se han osificado" },
            { id: "b", text: "Porque la radiografía convencional no permite visualizar estructuras óseas" },
            { id: "c", text: "Porque la ecografía utiliza radiación ionizante de mayor resolución" },
            { id: "d", text: "Porque los recién nacidos carecen de cápsula articular en la cadera" }
        ],
        correctAnswer: "a",
        explanation: "Durante los primeros 3 a 4 meses de vida, la epífisis femoral proximal y el techo cartilaginoso acetabular son radiolúcidos en radiografía simple, mientras que el ultrasonido permite visualizarlos directamente sin radiación ionizante."
    },

    // BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA
    {
        id: 26,
        block: "BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA",
        question: "¿Cómo se definen las líneas B («colas de cometa») en la ecografía pulmonar?",
        options: [
            { id: "a", text: "Artefactos horizontales equidistantes paralelos a la línea pleural" },
            { id: "b", text: "Sombras acústicas posteriores originadas por los arcos costales" },
            { id: "c", text: "Artefactos verticales hiperecogénicos que nacen en la línea pleural, llegan al fondo de la pantalla sin atenuarse, borran las líneas A y se mueven con el deslizamiento pleural" },
            { id: "d", text: "Imágenes anecoicas tabicadas localizadas exclusivamente en el pericardio" }
        ],
        correctAnswer: "c",
        explanation: "Las líneas B son artefactos hidroaéreos de reverberación en «cola de cometa» bien definidos, verticales, que parten exactamente de la línea pleural, borran las líneas A, alcanzan el borde inferior sin atenuarse y oscilan sincronizadamente con el deslizamiento pleural."
    },
    {
        id: 27,
        block: "BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA",
        question: "¿Cuál es el valor diagnóstico del «punto pulmonar» (lung point) en la ecografía torácica?",
        options: [
            { id: "a", text: "Descarta por completo la existencia de neumotórax" },
            { id: "b", text: "Indica siempre la presencia de un derrame pleural masivo" },
            { id: "c", text: "Corresponde a un artefacto normal en todos los pacientes sanos" },
            { id: "d", text: "Es el signo de mayor especificidad para confirmar neumotórax, al mostrar la zona de transición entre pulmón expandido y aire pleural" }
        ],
        correctAnswer: "d",
        explanation: "El punto pulmonar representa la frontera física donde el pulmón aireado contacta intermitentemente con la pared torácica durante la inspiración junto al espacio con aire pleural; tiene una especificidad cercana al 100% para confirmar y delimitar un neumotórax."
    },
    {
        id: 28,
        block: "BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA",
        question: "Al aplicar el modo M sobre la línea pleural en ecografía pulmonar, ¿qué patrones corresponden respectivamente a un pulmón normal (con deslizamiento) y a un neumotórax?",
        options: [
            { id: "a", text: "Signo del código de barras en pulmón normal y signo de la diana en neumotórax" },
            { id: "b", text: "Signo de la orilla de playa («seashore sign») en pulmón normal y signo del código de barras («estratosfera») en neumotórax" },
            { id: "c", text: "Signo del palo de hockey en pulmón normal y signo de la lavadora en neumotórax" },
            { id: "d", text: "Signo en espejo en pulmón normal y signo de doble contorno en neumotórax" }
        ],
        correctAnswer: "b",
        explanation: "El deslizamiento pleural normal produce un aspecto granular bajo la línea pleural («orilla de playa»); al ausentarse el deslizamiento en el neumotórax, todo el campo muestra líneas horizontales paralelas («código de barras» o signo de la estratosfera)."
    },
    {
        id: 29,
        block: "BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA",
        question: "Dentro del protocolo BLUE para la evaluación ecográfica de la disnea aguda, un perfil B (líneas B bilaterales difusas con deslizamiento pleural conservado) orienta principalmente hacia:",
        options: [
            { id: "a", text: "Edema agudo de pulmón (síndrome intersticial difuso)" },
            { id: "b", text: "Neumotórax a tensión unilateral" },
            { id: "c", text: "Tromboembolismo pulmonar aislado sin compromiso intersticial" },
            { id: "d", text: "Derrame pericárdico sin alteración pulmonar" }
        ],
        correctAnswer: "a",
        explanation: "En el algoritmo del protocolo BLUE de Lichtenstein, el perfil B (múltiples líneas B bilaterales anteriores con deslizamiento pleural presente) identifica síndrome alveolo-intersticial difuso, principalmente edema agudo de pulmón cardiogénico."
    },
    {
        id: 30,
        block: "BLOQUE VI. ECOGRAFÍA PULMONAR Y DIAFRAGMÁTICA",
        question: "En la ecografía diafragmática, además de medir la excursión del diafragma en modo M, ¿qué otro parámetro se evalúa en la zona de aposición con transductor lineal para valorar su función contráctil?",
        options: [
            { id: "a", text: "El diámetro de la vaina del nervio óptico" },
            { id: "b", text: "El ángulo beta acetabular" },
            { id: "c", text: "La fracción de engrosamiento diafragmático (variación del grosor entre espiración e inspiración)" },
            { id: "d", text: "El área de la válvula mitral por planimetría" }
        ],
        correctAnswer: "c",
        explanation: "En la zona de aposición intercostal con transductor lineal de alta frecuencia se mide el grosor muscular en espiración e inspiración máxima para calcular la fracción de engrosamiento [(Ginsp - Gesp) / Gesp × 100%], indicador directo de fuerza contráctil."
    }
];
