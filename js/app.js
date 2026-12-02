// ============================================================
// WORLD ENGLISH 2 · PRÁCTICA — lógica de la aplicación
// Pantallas: inicio · cuestionario · resultados · historial
// Todo se guarda en localStorage (funciona sin internet y
// abriendo index.html directamente).
// ============================================================
(function () {
    "use strict";

    const BANK = window.BANCO_INGLES || [];
    const PASS = 70;                 // % para aprobar
    const SECONDS_PER_Q = 72;        // tiempo del modo examen por pregunta
    const KEYS = {
        prefs: "we2.prefs.v1",
        history: "we2.history.v1",
        mistakes: "we2.mistakes.v1",
        active: "we2.active.v1"
    };
    const SECTIONS = [
        { id: "Grammar", label: "Grammar", icon: "grammar" },
        { id: "Vocabulary", label: "Vocabulary", icon: "vocabulary" },
        { id: "Skills", label: "Skills", icon: "skills" }
    ];
    const COUNTS = [10, 20, 30, 50, 0]; // 0 = todas

    // ------------------------------------------------------------
    // Utilidades
    // ------------------------------------------------------------
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const app = $("#app");

    const store = {
        get(key, fallback) {
            try {
                const v = localStorage.getItem(key);
                return v ? JSON.parse(v) : fallback;
            } catch (e) {
                return fallback;
            }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* modo privado / sin espacio */ }
        },
        del(key) {
            try { localStorage.removeItem(key); } catch (e) { /* */ }
        }
    };

    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }

    // Texto de la pregunta: separa el "Passage" y dibuja los espacios ______
    function formatQuestion(q) {
        const m = /^Passage: '(.+?[.!?])' (.+)$/s.exec(q);
        const blanks = (s) => esc(s).replace(/_{3,}/g, '<span class="blank" aria-label="espacio en blanco"></span>');
        if (m) return `<span class="passage">${blanks(m[1])}</span>${blanks(m[2])}`;
        return blanks(q);
    }

    function plainQuestion(q) {
        return q.replace(/_{3,}/g, "____");
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function fmtTime(sec) {
        sec = Math.max(0, Math.round(sec));
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${String(s).padStart(2, "0")}`;
    }

    function fmtDate(ts) {
        try {
            return new Date(ts).toLocaleString("es-PE", {
                day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
            });
        } catch (e) {
            return new Date(ts).toLocaleString();
        }
    }

    const ICON = {
        history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
        grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
        clock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
    };

    // Íconos de línea (estilo uniforme en iOS, Android y Windows)
    const PATHS = {
        grammar: '<path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M12 4v16"/><path d="M9 20h6"/>',
        vocabulary: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
        skills: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/><path d="M8 22h8"/>',
        practice: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.1 14c.2-1 .7-1.7 1.4-2.5A6 6 0 1 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.4 2.5"/>',
        exam: '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
        retry: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        chevronRight: '<path d="m9 18 6-6-6-6"/>',
        chevronDown: '<path d="m6 9 6 6 6-6"/>',
        trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
        chart: '<path d="M3 3v18h18"/><path d="M7 16l4-5 4 3 5-7"/>',
        alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
    };
    function ic(name, cls) {
        return `<svg class="ic${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`;
    }

    // ------------------------------------------------------------
    // Estado
    // ------------------------------------------------------------
    let prefs = Object.assign(
        { mode: "practice", topics: [], level: "all", count: 20 },
        store.get(KEYS.prefs, {})
    );
    let quiz = store.get(KEYS.active, null);
    let lastResult = null;
    let timerId = null;
    let openGroups = { Grammar: true, Vocabulary: false, Skills: false };
    let reviewFilter = "wrong";

    const topicsBySection = {};
    SECTIONS.forEach((s) => { topicsBySection[s.id] = []; });
    BANK.forEach((q) => {
        const list = topicsBySection[q.section] || (topicsBySection[q.section] = []);
        if (!list.includes(q.topic)) list.push(q.topic);
    });
    const shortName = (topic) => topic.split(" - ").slice(1).join(" - ") || topic;

    function savePrefs() { store.set(KEYS.prefs, prefs); }
    function saveQuiz() { if (quiz) store.set(KEYS.active, quiz); else store.del(KEYS.active); }

    function levelOk(q) { return prefs.level === "all" || q.level === prefs.level; }
    function topicOk(q) { return prefs.topics.length === 0 || prefs.topics.includes(q.topic); }
    function currentPool() { return BANK.filter((q) => levelOk(q) && topicOk(q)); }

    function getMistakes() { return store.get(KEYS.mistakes, {}); }
    function getHistory() { return store.get(KEYS.history, []); }

    // ------------------------------------------------------------
    // Hoja inferior (modal) y toast
    // ------------------------------------------------------------
    const sheet = $("#sheet");
    const sheetBody = $("#sheetBody");
    let lastFocus = null;

    function openSheet(html, bind) {
        lastFocus = document.activeElement;
        sheetBody.innerHTML = html;
        sheet.hidden = false;
        document.body.style.overflow = "hidden";
        if (bind) bind(sheetBody);
        const first = $("button", sheetBody);
        if (first) first.focus({ preventScroll: true });
    }

    function closeSheet() {
        sheet.hidden = true;
        sheetBody.innerHTML = "";
        document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    sheet.addEventListener("click", (e) => {
        if (e.target.closest("[data-close]")) closeSheet();
    });

    function confirmSheet({ title, text, okLabel, okClass = "btn-primary", cancelLabel = "Cancelar", onOk, extra }) {
        openSheet(`
            <h3 id="sheetTitle">${esc(title)}</h3>
            ${text ? `<p>${text}</p>` : ""}
            <div class="sheet-actions">
                <button class="btn ${okClass}" data-act="ok">${esc(okLabel)}</button>
                ${extra ? `<button class="btn btn-secondary" data-act="extra">${esc(extra.label)}</button>` : ""}
                <button class="btn btn-ghost" data-close>${esc(cancelLabel)}</button>
            </div>`, (root) => {
            $('[data-act="ok"]', root).onclick = () => { closeSheet(); onOk(); };
            const ex = $('[data-act="extra"]', root);
            if (ex) ex.onclick = () => { closeSheet(); extra.onClick(); };
        });
    }

    let toastTimer = null;
    function toast(msg) {
        const t = $("#toast");
        t.textContent = msg;
        t.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
    }

    // ------------------------------------------------------------
    // PANTALLA: INICIO
    // ------------------------------------------------------------
    function renderHome() {
        stopTimer();
        const history = getHistory();
        const mistakes = getMistakes();
        const mistakeCount = Object.keys(mistakes).filter((id) => BANK.some((q) => q.id === id)).length;
        const avg = history.length ? Math.round(history.reduce((s, h) => s + h.pct, 0) / history.length) : null;
        const pool = currentPool();
        const n = prefs.count === 0 ? pool.length : Math.min(prefs.count, pool.length);
        const levelCount = (topic) => BANK.filter((q) => q.topic === topic && levelOk(q)).length;

        const resume = quiz ? `
            <button class="resume-card" id="btnResume">
                <div>
                    <strong>Continuar ${quiz.mode === "exam" ? "examen" : "práctica"}</strong>
                    <span>Pregunta ${quiz.idx + 1} de ${quiz.items.length} · ${quiz.answers.filter((a) => a != null).length} respondidas</span>
                </div>
                <span class="chev">${ic("chevronRight")}</span>
            </button>` : "";

        const groups = SECTIONS.map((sec) => {
            const topics = topicsBySection[sec.id] || [];
            if (!topics.length) return "";
            const selected = topics.filter((t) => prefs.topics.includes(t)).length;
            const allSel = selected === topics.length;
            const total = topics.reduce((s, t) => s + levelCount(t), 0);
            const sub = prefs.topics.length === 0
                ? `${topics.length} temas · ${total} preguntas`
                : selected ? `${selected} de ${topics.length} temas elegidos` : `${topics.length} temas · ninguno elegido`;
            return `
            <div class="topic-group" data-open="${openGroups[sec.id] ? "true" : "false"}" data-sec="${sec.id}">
                <button class="topic-group-head" data-toggle-group="${sec.id}" aria-expanded="${openGroups[sec.id] ? "true" : "false"}">
                    <span class="tg-icon tg-${sec.id.toLowerCase()}">${ic(sec.icon)}</span>
                    <span><strong>${sec.label}</strong><small>${sub}</small></span>
                    <span class="tg-chev">${ic("chevronDown")}</span>
                </button>
                <div class="topic-group-body">
                    <div class="chips">
                        <button class="chip chip-all" data-section-all="${sec.id}" aria-pressed="${allSel ? "true" : "false"}">Todo ${sec.label}</button>
                        ${topics.map((t) => `
                            <button class="chip" data-topic="${esc(t)}" aria-pressed="${prefs.topics.includes(t) ? "true" : "false"}">
                                ${esc(shortName(t))} <span class="count">${levelCount(t)}</span>
                            </button>`).join("")}
                    </div>
                </div>
            </div>`;
        }).join("");

        const topicSummary = prefs.topics.length === 0
            ? "Todos los temas"
            : `${prefs.topics.length} ${prefs.topics.length === 1 ? "tema elegido" : "temas elegidos"}`;

        app.innerHTML = `
            <header class="topbar">
                <div class="brand">
                    <div class="brand-mark" aria-hidden="true">WE2</div>
                    <div class="brand-text">
                        <div class="brand-title">World English 2</div>
                        <div class="brand-sub">Third Edition · Práctica con ${BANK.length} preguntas</div>
                    </div>
                </div>
                <button class="icon-btn" id="btnHistory" aria-label="Ver historial">${ICON.history}</button>
            </header>

            <section class="hero">
                <h1>Practica inglés<br>a tu ritmo.</h1>
                <p>Gramática, vocabulario, lectura y pronunciación de nivel A2–B1.</p>
            </section>

            <div class="stats">
                <div class="stat"><div class="stat-value">${history.length}</div><div class="stat-label">Intentos</div></div>
                <div class="stat"><div class="stat-value">${avg == null ? "—" : avg + "%"}</div><div class="stat-label">Promedio</div></div>
                <div class="stat"><div class="stat-value">${mistakeCount}</div><div class="stat-label">Por repasar</div></div>
            </div>

            ${resume}

            <section class="block">
                <div class="block-head"><h2 class="block-title">Modo</h2></div>
                <div class="mode-grid">
                    <button class="mode-card" data-mode="practice" aria-pressed="${prefs.mode === "practice"}">
                        <span class="mode-icon">${ic("practice")}</span>
                        <strong>Práctica</strong>
                        <span>Ves la respuesta y la explicación al instante.</span>
                    </button>
                    <button class="mode-card" data-mode="exam" aria-pressed="${prefs.mode === "exam"}">
                        <span class="mode-icon">${ic("exam")}</span>
                        <strong>Examen</strong>
                        <span>Con tiempo. Resultados y correcciones al final.</span>
                    </button>
                </div>
            </section>

            <section class="block">
                <div class="block-head">
                    <h2 class="block-title">Temas</h2>
                    ${prefs.topics.length ? '<button class="link-btn" id="btnClearTopics">Usar todos</button>' : ""}
                </div>
                ${groups}
                <p class="selected-summary">${topicSummary}</p>
            </section>

            <section class="block row-2">
                <div>
                    <span class="field-label" id="lblLevel">Nivel</span>
                    <div class="segmented" role="group" aria-labelledby="lblLevel">
                        ${[["all", "Todos"], ["A2", "A2"], ["B1", "B1"]].map(([v, l]) =>
                            `<button data-level="${v}" aria-pressed="${prefs.level === v}">${l}</button>`).join("")}
                    </div>
                </div>
                <div>
                    <span class="field-label" id="lblCount">Preguntas</span>
                    <div class="segmented" role="group" aria-labelledby="lblCount">
                        ${COUNTS.map((c) => `<button data-count="${c}" aria-pressed="${prefs.count === c}">${c === 0 ? "Todas" : c}</button>`).join("")}
                    </div>
                </div>
            </section>

            ${mistakeCount ? `
            <section class="block">
                <button class="btn btn-secondary" id="btnMistakes" style="width:100%">${ic("retry")} Repasar mis errores (${mistakeCount})</button>
            </section>` : ""}

            <div class="cta-bar">
                <div class="cta-note">${pool.length ? `${n} preguntas · ${prefs.mode === "exam" ? `${fmtTime(n * SECONDS_PER_Q)} min` : "con explicaciones"}` : "No hay preguntas con estos filtros"}</div>
                <div class="cta-inner">
                    <button class="btn btn-primary" id="btnStart" ${pool.length ? "" : "disabled"}>
                        ${prefs.mode === "exam" ? "Comenzar examen" : "Comenzar práctica"}
                    </button>
                </div>
            </div>`;

        // Eventos
        $("#btnHistory").onclick = renderHistory;
        const r = $("#btnResume");
        if (r) r.onclick = () => { renderQuiz(); window.scrollTo(0, 0); };
        $$("[data-mode]").forEach((b) => b.onclick = () => { prefs.mode = b.dataset.mode; savePrefs(); renderHome(); });
        $$("[data-level]").forEach((b) => b.onclick = () => { prefs.level = b.dataset.level; savePrefs(); renderHome(); });
        $$("[data-count]").forEach((b) => b.onclick = () => { prefs.count = Number(b.dataset.count); savePrefs(); renderHome(); });
        $$("[data-toggle-group]").forEach((b) => b.onclick = () => {
            const id = b.dataset.toggleGroup;
            openGroups[id] = !openGroups[id];
            const g = b.closest(".topic-group");
            g.dataset.open = openGroups[id] ? "true" : "false";
            b.setAttribute("aria-expanded", openGroups[id] ? "true" : "false");
        });
        $$("[data-topic]").forEach((b) => b.onclick = () => {
            const t = b.dataset.topic;
            prefs.topics = prefs.topics.includes(t) ? prefs.topics.filter((x) => x !== t) : prefs.topics.concat(t);
            savePrefs();
            keepScroll(renderHome);
        });
        $$("[data-section-all]").forEach((b) => b.onclick = () => {
            const topics = topicsBySection[b.dataset.sectionAll];
            const all = topics.every((t) => prefs.topics.includes(t));
            prefs.topics = all ? prefs.topics.filter((t) => !topics.includes(t)) : Array.from(new Set(prefs.topics.concat(topics)));
            savePrefs();
            keepScroll(renderHome);
        });
        const clr = $("#btnClearTopics");
        if (clr) clr.onclick = () => { prefs.topics = []; savePrefs(); keepScroll(renderHome); };
        const mk = $("#btnMistakes");
        if (mk) mk.onclick = startMistakes;
        $("#btnStart").onclick = () => {
            if (quiz) {
                confirmSheet({
                    title: "Tienes un cuestionario sin terminar",
                    text: "Si empiezas uno nuevo, se descartará el progreso actual.",
                    okLabel: "Empezar uno nuevo",
                    extra: { label: "Continuar el anterior", onClick: renderQuiz },
                    onOk: () => startQuiz(currentPool(), prefs.mode)
                });
            } else {
                startQuiz(currentPool(), prefs.mode);
            }
        };
    }

    function keepScroll(fn) {
        const y = window.scrollY;
        fn();
        window.scrollTo(0, y);
    }

    // ------------------------------------------------------------
    // Crear cuestionario
    // ------------------------------------------------------------
    function buildItems(questions) {
        return questions.map((q) => {
            const order = shuffle(q.options.map((_, i) => i));
            return {
                id: q.id,
                topic: q.topic,
                level: q.level,
                q: q.q,
                options: order.map((i) => q.options[i]),
                answer: order.indexOf(q.answer),
                explanation: q.explanation
            };
        });
    }

    function startQuiz(pool, mode, limit) {
        const want = limit != null ? limit : prefs.count;
        const n = want === 0 ? pool.length : Math.min(want, pool.length);
        if (!n) { toast("No hay preguntas con estos filtros"); return; }
        const items = buildItems(shuffle(pool).slice(0, n));
        quiz = {
            mode: mode,
            items: items,
            answers: new Array(items.length).fill(null),
            idx: 0,
            elapsed: 0,
            limit: mode === "exam" ? items.length * SECONDS_PER_Q : 0,
            startedAt: Date.now()
        };
        saveQuiz();
        renderQuiz();
        window.scrollTo(0, 0);
    }

    function startMistakes() {
        const m = getMistakes();
        const pool = BANK.filter((q) => m[q.id]);
        if (!pool.length) { toast("¡No tienes errores pendientes!"); return; }
        const go = () => startQuiz(pool, "practice", Math.min(pool.length, 30));
        if (quiz) {
            confirmSheet({
                title: "¿Descartar el cuestionario actual?",
                text: "Tienes un cuestionario sin terminar.",
                okLabel: "Sí, repasar errores",
                onOk: go
            });
        } else go();
    }

    // ------------------------------------------------------------
    // PANTALLA: CUESTIONARIO
    // ------------------------------------------------------------
    function stopTimer() {
        if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function startTimer() {
        stopTimer();
        let last = Date.now();
        timerId = setInterval(() => {
            if (!quiz) return stopTimer();
            const now = Date.now();
            // Si Safari suspende la pestaña, no contamos ese tiempo de golpe
            quiz.elapsed += Math.min(now - last, 5000) / 1000;
            last = now;
            updateTimer();
            if (Math.floor(quiz.elapsed) % 5 === 0) saveQuiz();
            if (quiz.mode === "exam" && quiz.elapsed >= quiz.limit) {
                stopTimer();
                toast("Se acabó el tiempo");
                finishQuiz();
            }
        }, 1000);
    }

    function updateTimer() {
        const el = $("#timer");
        if (!el || !quiz) return;
        if (quiz.mode === "exam") {
            const left = quiz.limit - quiz.elapsed;
            $("span", el).textContent = fmtTime(left);
            el.classList.toggle("warn", left <= 60);
        }
    }

    function renderQuiz() {
        if (!quiz) return renderHome();
        const it = quiz.items[quiz.idx];
        const total = quiz.items.length;
        const answered = quiz.answers.filter((a) => a != null).length;
        const chosen = quiz.answers[quiz.idx];
        const isPractice = quiz.mode === "practice";
        const revealed = isPractice && chosen != null;
        const correctSoFar = quiz.answers.filter((a, i) => a != null && a === quiz.items[i].answer).length;
        const isLast = quiz.idx === total - 1;
        const progress = isPractice ? (quiz.idx + (revealed ? 1 : 0)) / total : answered / total;

        const options = it.options.map((opt, i) => {
            let cls = "option";
            let mark = "";
            if (revealed) {
                if (i === it.answer) { cls += " correct"; mark = ic("check"); }
                else if (i === chosen) { cls += " wrong"; mark = ic("x"); }
                else cls += " dim";
            } else if (chosen === i) cls += " selected";
            return `<li><button class="${cls}" data-opt="${i}" ${revealed ? "disabled" : ""} aria-pressed="${chosen === i}">
                <span class="letter">${String.fromCharCode(65 + i)}</span>
                <span class="otext">${esc(opt)}</span>
                ${mark ? `<span class="mark" aria-hidden="true">${mark}</span>` : ""}
            </button></li>`;
        }).join("");

        const ok = revealed && chosen === it.answer;
        const feedback = revealed ? `
            <div class="feedback ${ok ? "ok" : "bad"}" id="feedback">
                <div class="feedback-title">${ok ? ic("check") + " ¡Correcto!" : ic("x") + " Incorrecto"}</div>
                ${ok ? "" : `<div class="answer-line">Respuesta: <b>${esc(it.options[it.answer])}</b></div>`}
                <p style="margin-top:6px">${esc(it.explanation)}</p>
            </div>` : "";

        let actions;
        if (isPractice) {
            actions = revealed
                ? `<button class="btn btn-primary" data-act="next">${isLast ? "Ver resultados" : "Siguiente"}</button>`
                : `<button class="btn btn-secondary" data-act="skip">${isLast ? "Saltar y terminar" : "Saltar"}</button>`;
        } else {
            actions = `
                <button class="btn btn-secondary btn-icon-only" data-act="prev" aria-label="Pregunta anterior" ${quiz.idx === 0 ? "disabled" : ""}>${ICON.back}</button>
                ${isLast
                    ? `<button class="btn btn-primary" data-act="finish">Finalizar examen</button>`
                    : `<button class="btn btn-primary" data-act="next">${chosen == null ? "Saltar" : "Siguiente"}</button>`}`;
        }

        app.innerHTML = `
            <div class="quiz-top">
                <div class="quiz-top-row">
                    <button class="icon-btn" data-act="exit" aria-label="Salir">${ICON.close}</button>
                    <div class="quiz-counter">${quiz.idx + 1}<span> / ${total}</span></div>
                    <div class="spacer"></div>
                    ${isPractice
                        ? `<span class="pill score" aria-label="Aciertos">${ic("check")} ${correctSoFar}</span>`
                        : `<span class="pill" id="timer" aria-label="Tiempo restante">${ICON.clock}<span>${fmtTime(quiz.limit - quiz.elapsed)}</span></span>
                           <button class="icon-btn" data-act="map" aria-label="Ver todas las preguntas">${ICON.grid}</button>`}
                </div>
                <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress * 100)}"><div style="width:${progress * 100}%"></div></div>
            </div>

            <article class="qcard">
                <div class="q-meta">
                    <span class="tag">${esc(shortName(it.topic))}</span>
                    <span class="tag level">${esc(it.level)}</span>
                </div>
                <h2 class="q-text" lang="en">${formatQuestion(it.q)}</h2>
                <ul class="options" lang="en">${options}</ul>
                ${feedback}
                <p class="kbd-hint">Atajos: <kbd>1</kbd>–<kbd>4</kbd> elegir · <kbd>Enter</kbd> continuar${isPractice ? "" : " · <kbd>←</kbd> <kbd>→</kbd> navegar"}</p>
            </article>

            <div class="cta-bar"><div class="cta-inner">${actions}</div></div>`;

        updateTimer();
        if (!timerId) startTimer();

        $$("[data-opt]").forEach((b) => b.onclick = () => choose(Number(b.dataset.opt)));
        $$("[data-act]").forEach((b) => b.onclick = () => act(b.dataset.act));
    }

    function choose(i) {
        if (!quiz) return;
        const isPractice = quiz.mode === "practice";
        if (isPractice && quiz.answers[quiz.idx] != null) return;
        quiz.answers[quiz.idx] = (!isPractice && quiz.answers[quiz.idx] === i) ? null : i; // en examen se puede desmarcar
        saveQuiz();
        renderQuiz();
        if (isPractice) {
            const fb = $("#feedback");
            if (fb) {
                const r = fb.getBoundingClientRect();
                const bottomLimit = window.innerHeight - 110;
                if (r.bottom > bottomLimit) window.scrollBy({ top: r.bottom - bottomLimit, behavior: "smooth" });
            }
        }
    }

    function go(idx) {
        quiz.idx = Math.max(0, Math.min(quiz.items.length - 1, idx));
        saveQuiz();
        renderQuiz();
        window.scrollTo(0, 0);
    }

    function act(a) {
        if (!quiz) return;
        const isLast = quiz.idx === quiz.items.length - 1;
        switch (a) {
            case "next":
            case "skip":
                if (isLast) {
                    if (quiz.mode === "exam") return act("finish");
                    return finishQuiz();
                }
                return go(quiz.idx + 1);
            case "prev":
                return go(quiz.idx - 1);
            case "finish": {
                const pending = quiz.answers.filter((x) => x == null).length;
                return confirmSheet({
                    title: "¿Finalizar el examen?",
                    text: pending
                        ? `Te faltan <b>${pending}</b> ${pending === 1 ? "pregunta" : "preguntas"} por responder. Contarán como incorrectas.`
                        : "Respondiste todas las preguntas.",
                    okLabel: "Finalizar y ver resultados",
                    cancelLabel: "Seguir revisando",
                    onOk: finishQuiz
                });
            }
            case "map":
                return openMap();
            case "exit":
                return confirmSheet({
                    title: "¿Salir del cuestionario?",
                    text: "Tu progreso queda guardado y podrás continuar desde el inicio.",
                    okLabel: "Guardar y salir",
                    extra: {
                        label: "Descartar cuestionario", onClick: () => {
                            quiz = null; saveQuiz(); renderHome(); window.scrollTo(0, 0);
                        }
                    },
                    onOk: () => { saveQuiz(); stopTimer(); renderHome(); window.scrollTo(0, 0); }
                });
        }
    }

    function openMap() {
        const cells = quiz.items.map((_, i) => {
            const cls = [quiz.answers[i] != null ? "answered" : "", i === quiz.idx ? "current" : ""].join(" ");
            return `<button class="${cls}" data-go="${i}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`;
        }).join("");
        const pending = quiz.answers.filter((x) => x == null).length;
        openSheet(`
            <h3 id="sheetTitle">Preguntas</h3>
            <div class="qmap-legend">
                <span><i style="background:var(--primary-soft)"></i>Respondida</span>
                <span><i style="background:var(--surface-2)"></i>Pendiente (${pending})</span>
            </div>
            <div class="qmap">${cells}</div>
            <div class="sheet-actions">
                <button class="btn btn-primary" data-act-sheet="finish">Finalizar examen</button>
                <button class="btn btn-ghost" data-close>Cerrar</button>
            </div>`, (root) => {
            $$("[data-go]", root).forEach((b) => b.onclick = () => { closeSheet(); go(Number(b.dataset.go)); });
            $('[data-act-sheet="finish"]', root).onclick = () => { closeSheet(); act("finish"); };
        });
    }

    // ------------------------------------------------------------
    // Terminar y guardar resultados
    // ------------------------------------------------------------
    function finishQuiz() {
        if (!quiz) return;
        stopTimer();
        const items = quiz.items;
        let correct = 0, wrong = 0, skipped = 0;
        const mistakes = getMistakes();
        const byTopic = {};

        items.forEach((it, i) => {
            const a = quiz.answers[i];
            const t = byTopic[it.topic] || (byTopic[it.topic] = { ok: 0, total: 0 });
            t.total++;
            if (a == null) { skipped++; mistakes[it.id] = (mistakes[it.id] || 0) + 1; }
            else if (a === it.answer) { correct++; t.ok++; delete mistakes[it.id]; }
            else { wrong++; mistakes[it.id] = (mistakes[it.id] || 0) + 1; }
        });

        const pct = Math.round((correct / items.length) * 100);
        const history = getHistory();
        history.push({
            ts: Date.now(),
            mode: quiz.mode,
            total: items.length,
            correct, wrong, skipped, pct,
            seconds: Math.round(quiz.elapsed),
            topics: Object.keys(byTopic).length
        });
        store.set(KEYS.history, history.slice(-200));
        store.set(KEYS.mistakes, mistakes);

        lastResult = { quiz: quiz, correct, wrong, skipped, pct, byTopic };
        quiz = null;
        saveQuiz();
        reviewFilter = wrong + skipped > 0 ? "wrong" : "all";
        renderResults();
        window.scrollTo(0, 0);
    }

    // ------------------------------------------------------------
    // PANTALLA: RESULTADOS
    // ------------------------------------------------------------
    function renderResults() {
        const r = lastResult;
        if (!r) return renderHome();
        const q = r.quiz;
        const passed = r.pct >= PASS;
        const color = r.pct >= PASS ? "var(--ok)" : r.pct >= 50 ? "var(--warn)" : "var(--bad)";
        const verdict = r.pct >= 90 ? "¡Excelente!" : passed ? "¡Aprobado!" : r.pct >= 50 ? "Vas por buen camino" : "Sigue practicando";
        const C = 2 * Math.PI * 74;

        const topics = Object.entries(r.byTopic)
            .map(([t, v]) => ({ t, ...v, pct: Math.round((v.ok / v.total) * 100) }))
            .sort((a, b) => a.pct - b.pct || b.total - a.total);

        const TOP = 6;
        const bars = topics.map((x, idx) => {
            const c = x.pct >= PASS ? "var(--ok)" : x.pct >= 50 ? "var(--warn)" : "var(--bad)";
            return `<div class="bar-row" ${idx >= TOP ? 'data-extra hidden' : ""}>
                <div class="bar-row-head"><span>${esc(shortName(x.t))}</span><span>${x.ok}/${x.total}</span></div>
                <div class="bar"><div style="width:${Math.max(x.pct, 3)}%;background:${c}"></div></div>
            </div>`;
        }).join("");

        const wrongCount = r.wrong + r.skipped;

        app.innerHTML = `
            <header class="topbar">
                <button class="icon-btn" id="btnHome" aria-label="Volver al inicio">${ICON.back}</button>
                <div class="brand-title">Resultados</div>
                <button class="icon-btn" id="btnHistory" aria-label="Ver historial">${ICON.history}</button>
            </header>

            <section class="result-hero">
                <div class="ring">
                    <svg viewBox="0 0 172 172" aria-hidden="true">
                        <circle class="track" cx="86" cy="86" r="74"/>
                        <circle class="value" cx="86" cy="86" r="74" stroke="${color}"
                            stroke-dasharray="${C}" stroke-dashoffset="${C}" id="ringValue"/>
                    </svg>
                    <div class="ring-label"><strong>${r.pct}%</strong><span>${r.correct} de ${q.items.length}</span></div>
                </div>
                <div class="verdict" style="color:${color}">${verdict}</div>
                <div class="verdict-sub">${q.mode === "exam" ? "Examen" : "Práctica"} · ${passed ? `Superaste el ${PASS}%` : `Necesitas ${PASS}% para aprobar`}</div>
            </section>

            <div class="result-stats">
                <div class="stat"><div class="stat-value c-ok">${r.correct}</div><div class="stat-label">Correctas</div></div>
                <div class="stat"><div class="stat-value c-bad">${r.wrong}</div><div class="stat-label">Incorrectas</div></div>
                <div class="stat"><div class="stat-value c-muted">${r.skipped}</div><div class="stat-label">Sin responder</div></div>
                <div class="stat"><div class="stat-value">${fmtTime(q.elapsed)}</div><div class="stat-label">Tiempo</div></div>
            </div>

            <section class="block">
                <div class="block-head">
                    <h2 class="block-title">${topics.length > TOP ? "Temas a reforzar" : "Por tema"}</h2>
                    ${topics.length > TOP ? `<button class="link-btn" id="btnAllTopics">Ver todos (${topics.length})</button>` : ""}
                </div>
                <div class="bars">${bars}</div>
            </section>

            <section class="block">
                <div class="block-head"><h2 class="block-title">Revisión</h2></div>
                <div class="segmented" role="group" aria-label="Filtrar revisión" style="margin-bottom:12px">
                    <button data-filter="wrong" aria-pressed="${reviewFilter === "wrong"}">Para repasar (${wrongCount})</button>
                    <button data-filter="all" aria-pressed="${reviewFilter === "all"}">Todas (${q.items.length})</button>
                </div>
                <div id="reviewList"></div>
            </section>

            <div class="cta-bar"><div class="cta-inner">
                ${wrongCount ? `<button class="btn btn-secondary" id="btnRetryWrong">Repasar ${wrongCount}</button>` : ""}
                <button class="btn btn-primary" id="btnNew">Nuevo intento</button>
            </div></div>`;

        requestAnimationFrame(() => requestAnimationFrame(() => {
            const rv = $("#ringValue");
            if (rv) rv.style.strokeDashoffset = String(C * (1 - r.pct / 100));
        }));

        renderReview();
        const allT = $("#btnAllTopics");
        if (allT) allT.onclick = () => {
            $$("[data-extra]").forEach((el) => { el.hidden = false; });
            allT.remove();
        };
        $("#btnHome").onclick = () => { renderHome(); window.scrollTo(0, 0); };
        $("#btnHistory").onclick = renderHistory;
        $("#btnNew").onclick = () => { renderHome(); window.scrollTo(0, 0); };
        const rw = $("#btnRetryWrong");
        if (rw) rw.onclick = () => {
            const ids = q.items.filter((it, i) => q.answers[i] !== it.answer).map((it) => it.id);
            startQuiz(BANK.filter((b) => ids.includes(b.id)), "practice", 0);
            window.scrollTo(0, 0);
        };
        $$("[data-filter]").forEach((b) => b.onclick = () => {
            reviewFilter = b.dataset.filter;
            $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            renderReview();
        });
    }

    function renderReview() {
        const q = lastResult.quiz;
        const list = q.items.map((it, i) => ({ it, i, a: q.answers[i] }))
            .filter((x) => reviewFilter === "all" || x.a !== x.it.answer);

        $("#reviewList").innerHTML = list.length ? list.map(({ it, i, a }) => {
            const ok = a === it.answer;
            const yours = a == null
                ? `<div class="ri-line skip">Sin responder</div>`
                : ok ? "" : `<div class="ri-line bad">${ic("x")} Tu respuesta: ${esc(it.options[a])}</div>`;
            return `<div class="review-item">
                <div class="ri-head"><span class="${ok ? "c-ok" : "c-bad"}">${ic(ok ? "check" : "x")}</span> Pregunta ${i + 1} · ${esc(shortName(it.topic))}</div>
                <div class="ri-q" lang="en">${esc(plainQuestion(it.q))}</div>
                ${yours}
                <div class="ri-line ok">${ic("check")} ${esc(it.options[it.answer])}</div>
                <div class="ri-expl">${esc(it.explanation)}</div>
            </div>`;
        }).join("") : `<div class="empty"><div class="big c-ok">${ic("trophy")}</div>¡Sin errores! Respondiste todo correctamente.</div>`;
    }

    // ------------------------------------------------------------
    // PANTALLA: HISTORIAL
    // ------------------------------------------------------------
    function renderHistory() {
        stopTimer();
        const history = getHistory().slice().reverse();
        const avg = history.length ? Math.round(history.reduce((s, h) => s + h.pct, 0) / history.length) : 0;
        const best = history.length ? Math.max(...history.map((h) => h.pct)) : 0;

        app.innerHTML = `
            <header class="topbar">
                <button class="icon-btn" id="btnBack" aria-label="Volver">${ICON.back}</button>
                <div class="brand-title">Historial</div>
                <span style="width:44px"></span>
            </header>

            ${history.length ? `
            <div class="stats">
                <div class="stat"><div class="stat-value">${history.length}</div><div class="stat-label">Intentos</div></div>
                <div class="stat"><div class="stat-value">${avg}%</div><div class="stat-label">Promedio</div></div>
                <div class="stat"><div class="stat-value">${best}%</div><div class="stat-label">Mejor</div></div>
            </div>
            ${history.map((h) => `
                <div class="hist-item">
                    <div class="hist-score ${h.pct >= PASS ? "ok" : "bad"}">${h.pct}%</div>
                    <div class="hist-main">
                        <strong>${h.mode === "exam" ? "Examen" : "Práctica"} · ${h.correct}/${h.total}</strong>
                        <span>${esc(fmtDate(h.ts))} · ${fmtTime(h.seconds || 0)} · ${h.topics} ${h.topics === 1 ? "tema" : "temas"}</span>
                    </div>
                </div>`).join("")}
            <div class="block" style="margin-top:18px">
                <button class="btn btn-danger" id="btnClear" style="width:100%">Borrar historial</button>
            </div>` : `
            <div class="empty"><div class="big">${ic("chart")}</div>Aún no tienes intentos.<br>Completa un cuestionario para ver tu progreso aquí.</div>`}`;

        $("#btnBack").onclick = () => { renderHome(); window.scrollTo(0, 0); };
        const c = $("#btnClear");
        if (c) c.onclick = () => confirmSheet({
            title: "¿Borrar el historial?",
            text: "Se eliminarán todos tus intentos y la lista de errores por repasar. No se puede deshacer.",
            okLabel: "Borrar todo",
            okClass: "btn-danger",
            onOk: () => {
                store.del(KEYS.history);
                store.del(KEYS.mistakes);
                toast("Historial borrado");
                renderHistory();
            }
        });
        window.scrollTo(0, 0);
    }

    // ------------------------------------------------------------
    // Teclado (computadora / iPad con teclado)
    // ------------------------------------------------------------
    document.addEventListener("keydown", (e) => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (!sheet.hidden) {
            if (e.key === "Escape") closeSheet();
            return;
        }
        if (!quiz || !$(".qcard")) return;
        const k = e.key.toLowerCase();
        const n = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
        if (n >= 0 && n < quiz.items[quiz.idx].options.length) {
            e.preventDefault();
            choose(n);
        } else if (e.key === "Enter") {
            const btn = $('.cta-bar .btn-primary:not(:disabled)') || $('.cta-bar [data-act="skip"]');
            if (btn) { e.preventDefault(); btn.click(); }
        } else if (e.key === "ArrowRight" && quiz.mode === "exam") {
            e.preventDefault();
            if (quiz.idx < quiz.items.length - 1) go(quiz.idx + 1);
        } else if (e.key === "ArrowLeft" && quiz.mode === "exam") {
            e.preventDefault();
            go(quiz.idx - 1);
        }
    });

    // Guardar al cambiar de app (iOS puede cerrar la pestaña)
    document.addEventListener("visibilitychange", () => { if (document.hidden) saveQuiz(); });
    window.addEventListener("pagehide", saveQuiz);

    // ------------------------------------------------------------
    // Inicio
    // ------------------------------------------------------------
    if (!BANK.length) {
        app.innerHTML = '<div class="empty"><div class="big">' + ic("alert") + '</div>No se pudo cargar el banco de preguntas (js/banco-ingles.js).</div>';
        return;
    }
    renderHome();
})();
