/**
 * Lógica del Examen - Ecosonografía Abdominal, Ocular, Cardíaca, Pediátrica y Pulmonar
 * Especialización en Ecosonografía Diagnóstica - Dra. Jhalnie D´Elias
 * Escala de Calificación: 1 al 10 | Cronómetro: 45 min (90 seg por pregunta)
 * Descarga Directa en PDF + Fallback Nativo | Desbloqueo Admin Secreto: 4x 'K'
 */

(function () {
    'use strict';

    // Estado Global de la Aplicación
    const state = {
        currentStep: 'register',
        student: {
            nombre: '',
            apellido: '',
            cedula: '',
            email: '',
            startTime: null,
            submitTime: null
        },
        currentQuestionIndex: 0,
        answers: {}, // { [questionId]: optionId }
        
        // Cronómetros
        globalTimeRemaining: EXAM_CONFIG.totalSeconds, // 2700s (45m)
        questionTimeRemaining: EXAM_CONFIG.timePerQuestionSeconds, // 90s
        timerIntervalId: null,

        // Seguridad
        isExamActive: false,
        isDisqualified: false,
        disqualificationReason: '',
        disqualificationTime: null,
        securityGracePeriod: false
    };

    // Referencias al DOM
    const dom = {
        // Pasos / Pantallas
        stepRegister: document.getElementById('stepRegister'),
        stepSecurityWarning: document.getElementById('stepSecurityWarning'),
        stepExamActive: document.getElementById('stepExamActive'),
        stepDisqualified: document.getElementById('stepDisqualified'),
        stepResults: document.getElementById('stepResults'),

        // Formulario Registro
        registrationForm: document.getElementById('registrationForm'),
        studentNombre: document.getElementById('studentNombre'),
        studentApellido: document.getElementById('studentApellido'),
        studentCedula: document.getElementById('studentCedula'),
        studentEmail: document.getElementById('studentEmail'),
        accessKeyInput: document.getElementById('accessKeyInput'),
        registerErrorBox: document.getElementById('registerErrorBox'),

        // Pantalla Seguridad
        acceptSecurityCheckbox: document.getElementById('acceptSecurityCheckbox'),
        btnBackToRegister: document.getElementById('btnBackToRegister'),
        btnStartExam: document.getElementById('btnStartExam'),

        // Sala de Examen
        examStudentName: document.getElementById('examStudentName'),
        examStudentCedula: document.getElementById('examStudentCedula'),
        globalTimerDisplay: document.getElementById('globalTimerDisplay'),
        questionTimerBox: document.getElementById('questionTimerBox'),
        questionTimerDisplay: document.getElementById('questionTimerDisplay'),
        questionProgressBar: document.getElementById('questionProgressBar'),
        answeredCount: document.getElementById('answeredCount'),
        totalQuestionsCount: document.getElementById('totalQuestionsCount'),
        questionsNavGrid: document.getElementById('questionsNavGrid'),
        activeQuestionContainer: document.getElementById('activeQuestionContainer'),
        btnPrevQuestion: document.getElementById('btnPrevQuestion'),
        btnNextQuestion: document.getElementById('btnNextQuestion'),
        btnSubmitExam: document.getElementById('btnSubmitExam'),

        // Modales
        submitConfirmModal: document.getElementById('submitConfirmModal'),
        modalAnsweredCount: document.getElementById('modalAnsweredCount'),
        modalTotalCount: document.getElementById('modalTotalCount'),
        modalUnansweredWarning: document.getElementById('modalUnansweredWarning'),
        btnCancelSubmit: document.getElementById('btnCancelSubmit'),
        btnConfirmSubmit: document.getElementById('btnConfirmSubmit'),

        // Pantalla Descalificación
        disqStudentName: document.getElementById('disqStudentName'),
        disqStudentCedula: document.getElementById('disqStudentCedula'),
        disqStudentEmail: document.getElementById('disqStudentEmail'),
        disqTimestamp: document.getElementById('disqTimestamp'),
        btnDownloadDisqPdf: document.getElementById('btnDownloadDisqPdf'),

        // Pantalla Resultados
        resStudentName: document.getElementById('resStudentName'),
        resStudentCedula: document.getElementById('resStudentCedula'),
        resStudentEmail: document.getElementById('resStudentEmail'),
        resSubmitDate: document.getElementById('resSubmitDate'),
        resFinalScore: document.getElementById('resFinalScore'),
        resPercentage: document.getElementById('resPercentage'),
        resFinalStatus: document.getElementById('resFinalStatus'),
        resultsBreakdownContainer: document.getElementById('resultsBreakdownContainer'),
        sigStudentName: document.getElementById('sigStudentName'),
        sigStudentCedula: document.getElementById('sigStudentCedula'),
        btnDownloadPdf: document.getElementById('btnDownloadPdf'),

        // Modal Admin Secreto (4x K)
        adminSuccessModal: document.getElementById('adminSuccessModal'),
        btnAcceptAdminReset: document.getElementById('btnAcceptAdminReset')
    };

    // Inicialización del Módulo
    function init() {
        checkExistingSession();
        setupEventListeners();
        setupAntiCheatGlobalGuards();
        setupSecretAdminShortcut();
    }

    // Verificar si ya existe una prueba terminada o descalificada en este equipo
    function checkExistingSession() {
        const savedDisq = localStorage.getItem('ecofast_disqualified');
        if (savedDisq) {
            try {
                const disqData = JSON.parse(savedDisq);
                showDisqualificationScreen(disqData);
                return;
            } catch (e) {
                console.error(e);
            }
        }

        const savedResults = localStorage.getItem('ecofast_results');
        if (savedResults) {
            try {
                const resultsData = JSON.parse(savedResults);
                showResultsScreen(resultsData);
                return;
            } catch (e) {
                console.error(e);
            }
        }
    }

    // Event Listeners Principales
    function setupEventListeners() {
        dom.registrationForm.addEventListener('submit', handleRegistrationSubmit);

        dom.acceptSecurityCheckbox.addEventListener('change', function () {
            dom.btnStartExam.disabled = !this.checked;
        });

        dom.btnBackToRegister.addEventListener('click', () => {
            switchStep('register');
        });

        dom.btnStartExam.addEventListener('click', startExamSession);

        // Navegación entre preguntas
        dom.btnPrevQuestion.addEventListener('click', goToPreviousQuestion);
        dom.btnNextQuestion.addEventListener('click', goToNextQuestion);

        // Envío de Examen
        dom.btnSubmitExam.addEventListener('click', openSubmitConfirmModal);
        dom.btnCancelSubmit.addEventListener('click', closeSubmitConfirmModal);
        dom.btnConfirmSubmit.addEventListener('click', finalizeAndScoreExam);

        // Descargas Directas en PDF (Sin imprimir)
        if (dom.btnDownloadPdf) {
            dom.btnDownloadPdf.addEventListener('click', downloadResultsPdf);
        }
        if (dom.btnDownloadDisqPdf) {
            dom.btnDownloadDisqPdf.addEventListener('click', downloadDisqualificationPdf);
        }

        // Modal Admin Secreto
        if (dom.btnAcceptAdminReset) {
            dom.btnAcceptAdminReset.addEventListener('click', () => {
                dom.adminSuccessModal.classList.remove('active');
                switchStep('register');
            });
        }
    }

    // =========================================================================
    // ACCESO SECRETO DE ADMINISTRADOR: 4 PULSACIONES DE LA LETRA 'K'
    // =========================================================================
    function setupSecretAdminShortcut() {
        let kStrokeCount = 0;
        let kStrokeTimeout = null;

        window.addEventListener('keydown', function (e) {
            if (e.key === 'k' || e.key === 'K') {
                kStrokeCount++;
                clearTimeout(kStrokeTimeout);

                if (kStrokeCount >= 4) {
                    kStrokeCount = 0;
                    executeSecretAdminReset();
                    return;
                }

                kStrokeTimeout = setTimeout(() => {
                    kStrokeCount = 0;
                }, 2500);
            } else {
                if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt') {
                    kStrokeCount = 0;
                }
            }
        });
    }

    function executeSecretAdminReset() {
        state.isExamActive = false;
        if (state.timerIntervalId) {
            clearInterval(state.timerIntervalId);
        }
        removeExamSecurityWatchers();

        localStorage.removeItem('ecofast_disqualified');
        localStorage.removeItem('ecofast_results');
        localStorage.removeItem('ecofast_active_exam');
        localStorage.removeItem('ecofast_key_consumed_' + EXAM_CONFIG.accessKey.toUpperCase());

        for (let i = localStorage.length - 1; i >= 0; i--) {
            const key = localStorage.key(i);
            if (key && key.startsWith('ecofast_')) {
                localStorage.removeItem(key);
            }
        }

        state.answers = {};
        state.currentQuestionIndex = 0;
        state.isDisqualified = false;
        state.student = { nombre: '', apellido: '', cedula: '', email: '', startTime: null, submitTime: null };
        state.globalTimeRemaining = EXAM_CONFIG.totalSeconds;
        state.questionTimeRemaining = EXAM_CONFIG.timePerQuestionSeconds;

        if (dom.studentNombre) dom.studentNombre.value = '';
        if (dom.studentApellido) dom.studentApellido.value = '';
        if (dom.studentCedula) dom.studentCedula.value = '';
        if (dom.studentEmail) dom.studentEmail.value = '';
        if (dom.accessKeyInput) dom.accessKeyInput.value = '';
        if (dom.acceptSecurityCheckbox) dom.acceptSecurityCheckbox.checked = false;
        if (dom.btnStartExam) dom.btnStartExam.disabled = true;
        if (dom.registerErrorBox) {
            dom.registerErrorBox.style.display = 'none';
            dom.registerErrorBox.textContent = '';
        }

        if (dom.adminSuccessModal) {
            dom.adminSuccessModal.classList.add('active');
        } else {
            alert('¡MODO ADMIN ACTIVADO (4x K)! Se han restablecido todas las restricciones. Puede presentar el examen nuevamente.');
            switchStep('register');
        }
    }

    // Cambiar de pantalla visible
    function switchStep(stepName) {
        state.currentStep = stepName;
        const steps = [
            { name: 'register', el: dom.stepRegister },
            { name: 'warning', el: dom.stepSecurityWarning },
            { name: 'exam', el: dom.stepExamActive },
            { name: 'disqualified', el: dom.stepDisqualified },
            { name: 'results', el: dom.stepResults }
        ];

        steps.forEach(s => {
            if (s.name === stepName) {
                s.el.classList.add('active');
            } else {
                s.el.classList.remove('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Validación de Registro
    function handleRegistrationSubmit(e) {
        e.preventDefault();
        dom.registerErrorBox.style.display = 'none';
        dom.registerErrorBox.textContent = '';

        const nombre = dom.studentNombre.value.trim();
        const apellido = dom.studentApellido.value.trim();
        const cedula = dom.studentCedula.value.trim();
        const email = dom.studentEmail.value.trim();
        const keyEntered = dom.accessKeyInput.value.trim().toUpperCase();

        if (!nombre || !apellido || !cedula || !email || !keyEntered) {
            showRegisterError('Todos los campos son obligatorios para el residente.');
            return;
        }

        if (keyEntered !== EXAM_CONFIG.accessKey.toUpperCase()) {
            showRegisterError('Clave de acceso incorrecta. Verifique la clave oficial suministrada por la Dra. Jhalnie D´Elias.');
            return;
        }

        const keyConsumed = localStorage.getItem('ecofast_key_consumed_' + keyEntered);
        if (keyConsumed === 'true') {
            showRegisterError('Esta clave de acceso institucional (' + keyEntered + ') ya fue utilizada en este equipo. El examen es de uso único.');
            return;
        }

        state.student.nombre = nombre;
        state.student.apellido = apellido;
        state.student.cedula = cedula;
        state.student.email = email;

        switchStep('warning');
    }

    function showRegisterError(msg) {
        dom.registerErrorBox.textContent = msg;
        dom.registerErrorBox.style.display = 'block';
    }

    // Inicio de la Evaluación
    function startExamSession() {
        localStorage.setItem('ecofast_key_consumed_' + EXAM_CONFIG.accessKey.toUpperCase(), 'true');
        localStorage.setItem('ecofast_active_exam', 'true');

        state.student.startTime = new Date().toLocaleString('es-VE');
        state.isExamActive = true;
        state.securityGracePeriod = true;
        state.currentQuestionIndex = 0;
        state.globalTimeRemaining = EXAM_CONFIG.totalSeconds;
        state.questionTimeRemaining = EXAM_CONFIG.timePerQuestionSeconds;

        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {});
        }

        dom.examStudentName.textContent = `${state.student.nombre} ${state.student.apellido}`;
        dom.examStudentCedula.textContent = state.student.cedula;
        dom.totalQuestionsCount.textContent = EXAM_QUESTIONS.length;

        renderQuestionsNavGrid();
        renderCurrentQuestion();

        switchStep('exam');

        setTimeout(() => {
            state.securityGracePeriod = false;
        }, 1500);

        setupExamSecurityWatchers();
        startDualTimer();
    }

    // =========================================================================
    // CRONÓMETROS: GLOBAL (45 MIN) Y POR PREGUNTA (90 SEG)
    // =========================================================================
    function startDualTimer() {
        if (state.timerIntervalId) {
            clearInterval(state.timerIntervalId);
        }

        updateTimersDisplay();

        state.timerIntervalId = setInterval(() => {
            if (!state.isExamActive) {
                clearInterval(state.timerIntervalId);
                return;
            }

            state.globalTimeRemaining--;
            if (state.globalTimeRemaining <= 0) {
                state.globalTimeRemaining = 0;
                clearInterval(state.timerIntervalId);
                alert(`¡El tiempo total de ${EXAM_CONFIG.totalMinutes} minutos ha concluido! Su examen se enviará automáticamente.`);
                finalizeAndScoreExam();
                return;
            }

            state.questionTimeRemaining--;
            if (state.questionTimeRemaining <= 0) {
                if (state.currentQuestionIndex < EXAM_QUESTIONS.length - 1) {
                    goToNextQuestion();
                } else {
                    clearInterval(state.timerIntervalId);
                    alert('¡Ha concluido el tiempo de la última pregunta! Su examen se enviará automáticamente.');
                    finalizeAndScoreExam();
                    return;
                }
            }

            updateTimersDisplay();
        }, 1000);
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function updateTimersDisplay() {
        dom.globalTimerDisplay.textContent = formatTime(state.globalTimeRemaining);
        dom.questionTimerDisplay.textContent = formatTime(state.questionTimeRemaining);

        const percentRemaining = (state.questionTimeRemaining / EXAM_CONFIG.timePerQuestionSeconds) * 100;
        dom.questionProgressBar.style.width = `${percentRemaining}%`;

        const qDisplayInline = document.getElementById('qDisplayInline');
        if (qDisplayInline) {
            qDisplayInline.textContent = formatTime(state.questionTimeRemaining);
        }

        if (state.questionTimeRemaining <= 15) {
            dom.questionTimerBox.classList.add('timer-urgent');
            const qCountEl = document.getElementById('activeQuestionCountdown');
            if (qCountEl) qCountEl.classList.add('urgent');
        } else {
            dom.questionTimerBox.classList.remove('timer-urgent');
            const qCountEl = document.getElementById('activeQuestionCountdown');
            if (qCountEl) qCountEl.classList.remove('urgent');
        }
    }

    // =========================================================================
    // NAVEGACIÓN Y RENDERIZADO DE PREGUNTAS
    // =========================================================================
    function renderQuestionsNavGrid() {
        dom.questionsNavGrid.innerHTML = '';
        EXAM_QUESTIONS.forEach((q, index) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'nav-q-btn';
            btn.id = `nav-btn-${q.id}`;
            btn.textContent = index + 1;
            btn.title = `Ir a Pregunta ${index + 1}`;

            btn.addEventListener('click', () => {
                jumpToQuestion(index);
            });

            dom.questionsNavGrid.appendChild(btn);
        });
    }

    function updateNavGridStatus() {
        EXAM_QUESTIONS.forEach((q, index) => {
            const btn = document.getElementById(`nav-btn-${q.id}`);
            if (!btn) return;

            if (state.answers[q.id]) {
                btn.classList.add('answered');
            } else {
                btn.classList.remove('answered');
            }

            if (index === state.currentQuestionIndex) {
                btn.classList.add('active-current');
            } else {
                btn.classList.remove('active-current');
            }
        });
    }

    function renderCurrentQuestion() {
        const q = EXAM_QUESTIONS[state.currentQuestionIndex];
        const qNumber = state.currentQuestionIndex + 1;
        const totalQ = EXAM_QUESTIONS.length;

        dom.activeQuestionContainer.innerHTML = '';

        const qBlock = document.createElement('div');
        qBlock.className = 'question-block';

        const topBar = document.createElement('div');
        topBar.className = 'question-top-bar';
        topBar.innerHTML = `
            <span class="question-number-tag">Pregunta ${qNumber} de ${totalQ}</span>
            <span class="question-countdown-display" id="activeQuestionCountdown">Tiempo pregunta: <span id="qDisplayInline">${formatTime(state.questionTimeRemaining)}</span></span>
        `;
        qBlock.appendChild(topBar);

        if (q.block) {
            const blockBadge = document.createElement('div');
            blockBadge.className = 'question-block-badge';
            blockBadge.textContent = q.block;
            qBlock.appendChild(blockBadge);
        }

        const text = document.createElement('div');
        text.className = 'question-text';
        text.textContent = `${qNumber}. ${q.question}`;
        qBlock.appendChild(text);

        const optionsGroup = document.createElement('div');
        optionsGroup.className = 'options-group';

        q.options.forEach(opt => {
            const isSelected = state.answers[q.id] === opt.id;
            const optItem = document.createElement('label');
            optItem.className = 'option-item' + (isSelected ? ' selected' : '');
            optItem.id = `opt-${q.id}-${opt.id}`;

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question_${q.id}`;
            radio.value = opt.id;
            radio.checked = isSelected;

            radio.addEventListener('change', () => {
                selectOption(q.id, opt.id);
            });

            const textSpan = document.createElement('span');
            textSpan.className = 'option-text';
            textSpan.textContent = `${opt.id.toUpperCase()}) ${opt.text}`;

            optItem.appendChild(radio);
            optItem.appendChild(textSpan);
            optionsGroup.appendChild(optItem);
        });

        qBlock.appendChild(optionsGroup);
        dom.activeQuestionContainer.appendChild(qBlock);

        dom.btnPrevQuestion.disabled = (state.currentQuestionIndex === 0);
        if (state.currentQuestionIndex === totalQ - 1) {
            dom.btnNextQuestion.style.display = 'none';
            dom.btnSubmitExam.style.display = 'inline-block';
        } else {
            dom.btnNextQuestion.style.display = 'inline-block';
            dom.btnNextQuestion.textContent = 'Siguiente Pregunta »';
        }

        updateNavGridStatus();
        updateAnsweredCount();
    }

    function selectOption(questionId, optionId) {
        state.answers[questionId] = optionId;

        const qBlock = dom.activeQuestionContainer.querySelector('.question-block');
        if (qBlock) {
            const options = qBlock.querySelectorAll('.option-item');
            options.forEach(opt => opt.classList.remove('selected'));
            const currentOpt = document.getElementById(`opt-${questionId}-${optionId}`);
            if (currentOpt) currentOpt.classList.add('selected');
        }

        updateNavGridStatus();
        updateAnsweredCount();
    }

    function updateAnsweredCount() {
        const count = Object.keys(state.answers).length;
        dom.answeredCount.textContent = count;
    }

    function jumpToQuestion(index) {
        if (index < 0 || index >= EXAM_QUESTIONS.length) return;
        state.currentQuestionIndex = index;
        state.questionTimeRemaining = EXAM_CONFIG.timePerQuestionSeconds;
        renderCurrentQuestion();
        updateTimersDisplay();
    }

    function goToNextQuestion() {
        if (state.currentQuestionIndex < EXAM_QUESTIONS.length - 1) {
            state.currentQuestionIndex++;
            state.questionTimeRemaining = EXAM_CONFIG.timePerQuestionSeconds;
            renderCurrentQuestion();
            updateTimersDisplay();
        }
    }

    function goToPreviousQuestion() {
        if (state.currentQuestionIndex > 0) {
            state.currentQuestionIndex--;
            state.questionTimeRemaining = EXAM_CONFIG.timePerQuestionSeconds;
            renderCurrentQuestion();
            updateTimersDisplay();
        }
    }

    // =========================================================================
    // SISTEMA ANTI-FRAUDE (DESAPROBACIÓN AUTOMÁTICA)
    // =========================================================================
    function setupExamSecurityWatchers() {
        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('blur', onWindowBlur);
        window.addEventListener('beforeunload', onBeforeUnload);
    }

    function removeExamSecurityWatchers() {
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('blur', onWindowBlur);
        window.removeEventListener('beforeunload', onBeforeUnload);
    }

    function onVisibilityChange() {
        if (!state.isExamActive || state.securityGracePeriod) return;

        if (document.hidden) {
            triggerDisqualification('Infracción detectada: Cambio de pestaña o minimización de la ventana del examen.');
        }
    }

    function onWindowBlur() {
        if (!state.isExamActive || state.securityGracePeriod) return;

        setTimeout(() => {
            if (!document.hasFocus() && state.isExamActive) {
                triggerDisqualification('Infracción detectada: Pérdida del foco de pantalla por interacción con otra aplicación o programa externo.');
            }
        }, 300);
    }

    function onBeforeUnload(e) {
        if (state.isExamActive) {
            triggerDisqualification('Infracción detectada: Intento de recarga o cierre forzado de la evaluación.');
            e.preventDefault();
            e.returnValue = 'El examen está activo. Si sale ahora será desaprobado automáticamente con nota 01/10.';
            return e.returnValue;
        }
    }

    function triggerDisqualification(reason) {
        if (!state.isExamActive || state.isDisqualified) return;

        state.isExamActive = false;
        state.isDisqualified = true;
        state.disqualificationReason = reason;
        state.disqualificationTime = new Date().toLocaleString('es-VE');

        if (state.timerIntervalId) {
            clearInterval(state.timerIntervalId);
        }
        removeExamSecurityWatchers();

        const disqData = {
            student: state.student,
            reason: reason,
            timestamp: state.disqualificationTime,
            score: 1.0
        };

        localStorage.setItem('ecofast_disqualified', JSON.stringify(disqData));
        localStorage.removeItem('ecofast_active_exam');

        showDisqualificationScreen(disqData);
    }

    function showDisqualificationScreen(disqData) {
        dom.disqStudentName.textContent = `${disqData.student.nombre} ${disqData.student.apellido}`;
        dom.disqStudentCedula.textContent = disqData.student.cedula;
        dom.disqStudentEmail.textContent = disqData.student.email;
        dom.disqTimestamp.textContent = disqData.timestamp;

        switchStep('disqualified');
    }

    function setupAntiCheatGlobalGuards() {
        document.addEventListener('contextmenu', (e) => {
            if (state.isExamActive) {
                e.preventDefault();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!state.isExamActive) return;

            if (e.key === 'F12' || 
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
                (e.ctrlKey && (e.key === 'u' || e.key === 'U'))
            ) {
                e.preventDefault();
            }

            if (e.ctrlKey && (e.key === 'c' || e.key === 'C' || e.key === 'v' || e.key === 'V')) {
                e.preventDefault();
            }
        });
    }

    // =========================================================================
    // ENTREGA Y CALIFICACIÓN (ESCALA 1 AL 10)
    // =========================================================================
    function openSubmitConfirmModal() {
        const answeredCount = Object.keys(state.answers).length;
        const total = EXAM_QUESTIONS.length;
        const unanswered = total - answeredCount;
        const ptsPerQ = (EXAM_CONFIG.totalPoints / total).toFixed(2);

        dom.modalAnsweredCount.textContent = answeredCount;
        dom.modalTotalCount.textContent = total;

        if (unanswered > 0) {
            dom.modalUnansweredWarning.textContent = `Aviso: Aún tiene ${unanswered} pregunta(s) sin responder. Cada respuesta correcta pondera ${ptsPerQ} puntos (1/3 pto). Las omitidas sumarán 0 puntos.`;
        } else {
            dom.modalUnansweredWarning.textContent = `Ha contestado las ${total} preguntas del examen.`;
        }

        dom.submitConfirmModal.classList.add('active');
    }

    function closeSubmitConfirmModal() {
        dom.submitConfirmModal.classList.remove('active');
    }

    function finalizeAndScoreExam() {
        closeSubmitConfirmModal();

        state.isExamActive = false;
        if (state.timerIntervalId) {
            clearInterval(state.timerIntervalId);
        }
        removeExamSecurityWatchers();

        state.student.submitTime = new Date().toLocaleString('es-VE');

        let correctCount = 0;
        const reviewDetails = [];
        const totalQuestions = EXAM_QUESTIONS.length;
        const pointsPerQuestion = EXAM_CONFIG.totalPoints / totalQuestions;

        EXAM_QUESTIONS.forEach(q => {
            const studentSelected = state.answers[q.id] || null;
            const isCorrect = studentSelected === q.correctAnswer;
            if (isCorrect) {
                correctCount++;
            }

            const selectedOptObj = q.options.find(o => o.id === studentSelected);
            const correctOptObj = q.options.find(o => o.id === q.correctAnswer);

            reviewDetails.push({
                questionId: q.id,
                block: q.block || '',
                questionText: q.question,
                studentSelectedId: studentSelected,
                studentSelectedText: selectedOptObj ? `${selectedOptObj.id.toUpperCase()}) ${selectedOptObj.text}` : 'No contestada',
                correctAnswerId: q.correctAnswer,
                correctAnswerText: `${correctOptObj.id.toUpperCase()}) ${correctOptObj.text}`,
                isCorrect: isCorrect,
                pointsEarned: isCorrect ? pointsPerQuestion : 0,
                explanation: q.explanation
            });
        });

        const rawScore = (correctCount * EXAM_CONFIG.totalPoints) / totalQuestions;
        const finalScore = Math.max(1.0, rawScore);
        const percentage = Math.round((correctCount / totalQuestions) * 100);
        const isApproved = finalScore >= EXAM_CONFIG.minPassingScore;
        const statusText = isApproved ? 'APROBADO' : 'REPROBADO';

        const resultsData = {
            student: state.student,
            correctCount: correctCount,
            totalQuestions: totalQuestions,
            score: finalScore.toFixed(1),
            percentage: percentage,
            statusText: statusText,
            isApproved: isApproved,
            reviewDetails: reviewDetails,
            submitDate: state.student.submitTime
        };

        localStorage.setItem('ecofast_results', JSON.stringify(resultsData));
        localStorage.removeItem('ecofast_active_exam');

        showResultsScreen(resultsData);
    }

    function showResultsScreen(data) {
        dom.resStudentName.textContent = `${data.student.nombre} ${data.student.apellido}`;
        dom.resStudentCedula.textContent = data.student.cedula;
        dom.resStudentEmail.textContent = data.student.email;
        dom.resSubmitDate.textContent = data.submitDate;

        dom.sigStudentName.textContent = `${data.student.nombre} ${data.student.apellido}`;
        dom.sigStudentCedula.textContent = data.student.cedula;

        const ptsPerQ = (EXAM_CONFIG.totalPoints / data.totalQuestions).toFixed(2);
        dom.resFinalScore.textContent = `${data.score} / ${EXAM_CONFIG.totalPoints}.0 PUNTOS`;
        dom.resPercentage.textContent = `${data.percentage}% de Aciertos (${data.correctCount} de ${data.totalQuestions} correctas - ${ptsPerQ} ptos c/u)`;
        dom.resFinalStatus.textContent = data.statusText;

        dom.resultsBreakdownContainer.innerHTML = '';
        data.reviewDetails.forEach((item, index) => {
            const itemBox = document.createElement('div');
            itemBox.className = 'review-item';

            if (item.block) {
                const blockTag = document.createElement('div');
                blockTag.className = 'review-block-tag';
                blockTag.textContent = item.block;
                itemBox.appendChild(blockTag);
            }

            const earnedPts = typeof item.pointsEarned === 'number' ? item.pointsEarned : (EXAM_CONFIG.totalPoints / data.totalQuestions);
            const header = document.createElement('div');
            header.className = 'review-header';
            const qTitleSpan = document.createElement('span');
            qTitleSpan.textContent = `Pregunta ${index + 1}: ${item.questionText}`;
            const qScoreSpan = document.createElement('span');
            qScoreSpan.textContent = item.isCorrect ? `✔ CORRECTA (+${earnedPts.toFixed(2)} ptos)` : '✖ INCORRECTA (0.00 ptos)';
            header.appendChild(qTitleSpan);
            header.appendChild(qScoreSpan);
            itemBox.appendChild(header);

            const userAns = document.createElement('div');
            userAns.className = 'review-answer-row';
            const userLabel = document.createElement('strong');
            userLabel.textContent = 'Su respuesta: ';
            userAns.appendChild(userLabel);
            userAns.appendChild(document.createTextNode(item.studentSelectedText));
            itemBox.appendChild(userAns);

            const correctAns = document.createElement('div');
            correctAns.className = 'review-answer-row';
            const correctLabel = document.createElement('strong');
            correctLabel.textContent = 'Respuesta correcta: ';
            correctAns.appendChild(correctLabel);
            correctAns.appendChild(document.createTextNode(item.correctAnswerText));
            itemBox.appendChild(correctAns);

            if (item.explanation) {
                const exp = document.createElement('div');
                exp.className = 'review-explanation';
                const expLabel = document.createElement('strong');
                expLabel.textContent = 'Fundamento clínico/ecográfico: ';
                exp.appendChild(expLabel);
                exp.appendChild(document.createTextNode(item.explanation));
                itemBox.appendChild(exp);
            }

            dom.resultsBreakdownContainer.appendChild(itemBox);
        });

        switchStep('results');
    }

    // =========================================================================
    // EXPORTACIÓN A PDF CON CAÍDA GARANTIZADA A IMPRESIÓN / GUARDADO NATIVO
    // =========================================================================
    function downloadResultsPdf() {
        const element = document.getElementById('actaOfficialDocument');
        if (!element) return;

        const btn = dom.btnDownloadPdf;
        const originalText = btn ? btn.textContent : '';
        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Generando archivo PDF...';
        }

        const cedulaClean = (state.student.cedula || 'Residente').replace(/[^a-zA-Z0-9]/g, '_');
        const filename = `Acta_Examen_Ecosonografia_${cedulaClean}.pdf`;

        window.scrollTo(0, 0);

        // Si por restricciones de archivo local (file://) html2pdf no se ejecuta, usar el diálogo nativo "Guardar como PDF"
        try {
            if (window.html2pdf) {
                const opt = {
                    margin: [10, 10, 10, 10],
                    filename: filename,
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: {
                        scale: 2,
                        backgroundColor: '#ffffff',
                        scrollY: 0,
                        scrollX: 0
                    },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                    pagebreak: {
                        mode: ['avoid-all', 'css', 'legacy'],
                        avoid: ['.review-item', '.summary-score-box', '.signatures-container', '.audit-table', '.acta-header']
                    }
                };

                window.html2pdf().set(opt).from(element).save().then(() => {
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = originalText;
                    }
                }).catch(err => {
                    console.warn('html2pdf falló, utilizando impresión/guardado nativo:', err);
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = originalText;
                    }
                    window.print();
                });
            } else {
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = originalText;
                }
                window.print();
            }
        } catch (e) {
            console.warn('Excepción al exportar PDF:', e);
            if (btn) {
                btn.disabled = false;
                btn.textContent = originalText;
            }
            window.print();
        }
    }

    function downloadDisqualificationPdf() {
        const element = document.getElementById('disqOfficialDocument');
        if (!element) return;

        const btn = dom.btnDownloadDisqPdf;
        const originalText = btn ? btn.textContent : '';
        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Generando archivo PDF...';
        }

        const cedulaClean = (state.student.cedula || 'Residente').replace(/[^a-zA-Z0-9]/g, '_');
        const filename = `Acta_Descalificacion_Ecosonografia_${cedulaClean}.pdf`;

        window.scrollTo(0, 0);

        try {
            if (window.html2pdf) {
                const opt = {
                    margin: [10, 10, 10, 10],
                    filename: filename,
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: {
                        scale: 2,
                        backgroundColor: '#ffffff',
                        scrollY: 0,
                        scrollX: 0
                    },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                    pagebreak: {
                        mode: ['avoid-all', 'css', 'legacy'],
                        avoid: ['.audit-table']
                    }
                };

                window.html2pdf().set(opt).from(element).save().then(() => {
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = originalText;
                    }
                }).catch(err => {
                    console.warn('html2pdf falló, utilizando impresión/guardado nativo:', err);
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = originalText;
                    }
                    window.print();
                });
            } else {
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = originalText;
                }
                window.print();
            }
        } catch (e) {
            console.warn('Excepción al exportar PDF:', e);
            if (btn) {
                btn.disabled = false;
                btn.textContent = originalText;
            }
            window.print();
        }
    }

    document.addEventListener('DOMContentLoaded', init);

})();
