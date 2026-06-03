// ==========================================================================
// UTILS & HELPER FUNCTIONS
// ==========================================================================
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ==========================================================================
// FISICA DELLE PARTICELLE GLITTER (FOTOREALISTICA)
// ==========================================================================
const canvas = document.getElementById('glitter-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationFrameId = null;

function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

class GlitterParticle {
    constructor(x, y, isBurst = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        
        // Dimensioni ridotte per un effetto polvere di stelle più realistico
        this.size = isBurst ? Math.random() * 2 + 0.8 : Math.random() * 1.5 + 0.5;
        
        // Fisica: gravità, vento e attrito
        this.speedX = isBurst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.8;
        this.speedY = isBurst ? (Math.random() - 0.5) * 6 : Math.random() * 0.4 + 0.2; // Forza verso il basso (gravità costante)
        
        this.gravity = isBurst ? 0.08 : 0.005;
        this.friction = 0.97; // Attrito per rallentare l'esplosione
        
        this.color = this.getRandomColor();
        this.alpha = isBurst ? 1 : Math.random() * 0.7 + 0.3;
        
        this.twinklePhase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.05 + 0.02;
        this.decay = isBurst ? Math.random() * 0.015 + 0.005 : 0;
        this.angle = Math.random() * Math.PI * 2;
        this.spinSpeed = (Math.random() - 0.5) * 0.05;
    }

    getRandomColor() {
        const colors = [
            'rgba(255, 223, 128, ',  // Bagliore oro caldo
            'rgba(255, 239, 179, ',  // Oro chiaro stellare
            'rgba(255, 51, 153, ',   // Fucsia brillante
            'rgba(255, 128, 191, ',  // Rosa morbido
            'rgba(255, 255, 255, ',  // Luce bianca pura
            'rgba(255, 204, 229, '   // Cipria rosata
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        // Applica forze fisiche
        this.speedY += this.gravity;
        this.speedX *= this.friction;
        this.speedY *= this.friction;
        
        this.x += this.speedX;
        this.y += this.speedY;
        
        this.angle += this.spinSpeed;

        if (this.decay > 0) {
            this.alpha -= this.decay;
        } else {
            // Scintillio sinusoidale per non dare effetto a scatti
            this.twinklePhase += this.twinkleSpeed;
            this.alpha = 0.4 + Math.sin(this.twinklePhase) * 0.35;
        }

        // Rigenera le particelle che cadono fuori o muoiono
        if (this.decay === 0) {
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
                this.speedY = Math.random() * 0.4 + 0.2;
            }
        }
    }

    draw() {
        ctx.save();
        ctx.beginPath();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Disegna stella a 4 punte per bagliori grandi, cerchio sfocato per micro-polvere
        if (this.size > 1.2 && Math.random() > 0.4) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color.includes('255, 223') ? '#ffe066' : '#ff3399';
            
            const spikes = 4;
            const outerRadius = this.size * 2.5;
            const innerRadius = this.size * 0.4;
            let rot = Math.PI / 2 * 3;
            let x = 0;
            let y = -outerRadius;
            const step = Math.PI / spikes;

            ctx.moveTo(0, -outerRadius);
            for (let i = 0; i < spikes; i++) {
                x = Math.cos(rot) * outerRadius;
                y = Math.sin(rot) * outerRadius;
                ctx.lineTo(x, y);
                rot += step;

                x = Math.cos(rot) * innerRadius;
                y = Math.sin(rot) * innerRadius;
                ctx.lineTo(x, y);
                rot += step;
            }
            ctx.lineTo(0, -outerRadius);
            ctx.closePath();
            ctx.fillStyle = this.color + Math.max(0, this.alpha) + ')';
            ctx.fill();
        } else {
            // Polvere di stelle sfumata
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + Math.max(0, this.alpha) + ')';
            ctx.fill();
        }
        ctx.restore();
    }
}

function initGlitter() {
    particles = [];
    // 80 particelle d'atmosfera
    for (let i = 0; i < 80; i++) {
        particles.push(new GlitterParticle());
    }
}

function spawnBurst(x, y, count = 30) {
    for (let i = 0; i < count; i++) {
        particles.push(new GlitterParticle(x, y, true));
    }
}

function animateGlitter() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Rimuove particelle invisibili
    particles = particles.filter(p => p.alpha > 0);
    
    // Mantieni il conteggio base stabile
    const baseCount = particles.filter(p => p.decay === 0).length;
    if (baseCount < 80) {
        particles.push(new GlitterParticle(null, -10));
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    animationFrameId = requestAnimationFrame(animateGlitter);
}

// Scoppio al tocco
window.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x >= 0 && x <= canvas.width && y >= 0 && y <= canvas.height) {
        spawnBurst(x, y, 12);
    }
});


// ==========================================================================
// GENERATORI PROCEDURALI DI MATEMATICA PER CLASSE E DIFFICOLTÀ (100.000+ Combinazioni)
// ==========================================================================

const generators = {
    // ----------------------------------------------------------------------
    // CLASSE PRIMA: Aritmetica, Equazioni di 1° grado, Logica semplice
    // ----------------------------------------------------------------------
    1: {
        facile: [
            // Divisione Facile (3 cifre per 1 cifra)
            function() {
                const A = Math.floor(Math.random() * 800) + 100; // 100 - 899
                const B = Math.floor(Math.random() * 7) + 3; // 3 - 9
                const Q = Math.floor(A / B);
                const R = A % B;
                const opt1 = `${Q} con resto ${R}`;
                const opt2 = `${Q} con resto ${(R + 1) % B === R ? (R + 2) % B : (R + 1) % B}`;
                const opt3 = `${Q - 1} con resto ${R}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question: `Quanto fa ${A} diviso ${B}?`, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Equazione di 1° Grado Facile
            function() {
                const a = Math.floor(Math.random() * 7) + 2; // 2 - 8
                const x = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 6) + 1); // -6 a 6
                const b = -a * x;
                const question = `Risolvi l'equazione lineare:\n${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)} = 0`;
                const opt1 = `x = ${x}`;
                const opt2 = `x = ${-x}`;
                const opt3 = `x = ${x + (x > 0 ? 1 : -1)}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Logica Facile (Stampanti di Archimede)
            function() {
                const N = Math.floor(Math.random() * 5) + 3; // 3 - 7
                const P = Math.floor(Math.random() * 15) + 10; // 10 - 24
                const question = `Se ${N} stampanti stampano ${N} pagine in ${N} minuti, quanti minuti impiegano ${P} stampanti a stampare ${P} pagine?`;
                const opt1 = `${N} minuti`;
                const opt2 = `${P} minuti`;
                const opt3 = `1 minuto`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        medio: [
            // Divisione Media (4 cifre per 1 cifra)
            function() {
                const A = Math.floor(Math.random() * 8000) + 1000;
                const B = Math.floor(Math.random() * 7) + 3;
                const Q = Math.floor(A / B);
                const R = A % B;
                const opt1 = `${Q} con resto ${R}`;
                let wRest = (R + 1) % B;
                if (wRest === R) wRest = (R + 2) % B;
                const opt2 = `${Q} con resto ${wRest}`;
                const opt3 = `${Q + (Math.random() > 0.5 ? 1 : -1)} con resto ${(R + 2) % B}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question: `Quanto fa ${A} diviso ${B}?`, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Equazione di 1° Grado Media
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2 - 5
                const x = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1); // -5 a 5
                const c = a + Math.floor(Math.random() * 3) + 2; // c > a
                const d = (a - c) * x; // ax - cx = d -> x = d/(a-c)
                const question = `Risolvi l'equazione lineare:\n${a}x = ${c}x ${d >= 0 ? '+ ' + d : '- ' + Math.abs(d)}`;
                const opt1 = `x = ${x}`;
                const opt2 = `x = ${-x}`;
                const opt3 = `x = ${x + 2}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Logica Media (Problema Lumaca)
            function() {
                const U = Math.floor(Math.random() * 3) + 3; // sale 3-5
                const D = U - (Math.floor(Math.random() * 2) + 1); // scivola
                const H = Math.floor(Math.random() * 10) + 15; // altezza 15-24
                const days = Math.ceil((H - U) / (U - D)) + 1;
                const question = `Una lumaca deve salire su un muro alto ${H} metri. Di giorno sale di ${U} metri, ma di notte scivola giù di ${D} metri. In quanti giorni arriverà in cima?`;
                const opt1 = `${days} giorni`;
                const opt2 = `${days + 1} giorni`;
                const opt3 = `${Math.ceil(H / (U - D))} giorni`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        difficile: [
            // Divisione Difficile (5 cifre per 2 cifre)
            function() {
                const A = Math.floor(Math.random() * 80000) + 10000; // 10000 - 89999
                const B = Math.floor(Math.random() * 15) + 11; // 11 - 25
                const Q = Math.floor(A / B);
                const R = A % B;
                const opt1 = `${Q} con resto ${R}`;
                const opt2 = `${Q} con resto ${(R + 3) % B}`;
                const opt3 = `${Q - 1} con resto ${(R + 5) % B}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question: `Quanto fa ${A} diviso ${B}?`, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Equazione Fratta di 1° Grado Difficile
            function() {
                const a = 2, b = 3; // denominatori
                const x = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1); // soluzione intera
                const c = 6 * x; // x/2 + x/3 = 5/6 * x
                const num = 5 * x;
                const question = `Risolvi l'equazione con frazioni:\nx/2 + x/3 = ${num}/6`;
                const opt1 = `x = ${x}`;
                const opt2 = `x = ${-x}`;
                const opt3 = `x = ${x * 2}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Logica Difficile (Animali di Archimede)
            function() {
                const c = Math.floor(Math.random() * 8) + 6; // conigli 6-13
                const g = Math.floor(Math.random() * 10) + 8; // galline 8-17
                const H = c + g;
                const L = 4*c + 2*g;
                const question = `In un cortile ci sono galline e conigli. In tutto si contano ${H} teste e ${L} zampe. Quanti conigli ci sono nel cortile?`;
                const opt1 = `${c} conigli`;
                const opt2 = `${g} conigli`;
                const opt3 = `${c - 1} conigli`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ]
    },

    // ----------------------------------------------------------------------
    // CLASSE SECONDA: Equazioni/Disequazioni 2°, Sistemi 2x2, Radicali
    // ----------------------------------------------------------------------
    2: {
        facile: [
            // Equazione di 2° Grado Facile (pura)
            function() {
                const a = Math.floor(Math.random() * 5) + 2; // 2-6
                const aSq = a * a;
                const question = `Risolvi l'equazione pura:\nx² - ${aSq} = 0`;
                const opt1 = `x = ±${a}`;
                const opt2 = `x = ${a}`;
                const opt3 = `Nessuna soluzione reale`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Disequazione 2° Grado Facile
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2-5
                const aSq = a * a;
                const question = `Risolvi la disequazione:\nx² - ${aSq} > 0`;
                const opt1 = `x < -${a} o x > ${a}`;
                const opt2 = `-${a} < x < ${a}`;
                const opt3 = `x > ${a}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Sistema 2x2 Facile (somma e differenza)
            function() {
                const x = Math.floor(Math.random() * 5) + 2; // 2-6
                const y = Math.floor(Math.random() * 3) + 1; // 1-3
                const s = x + y;
                const d = x - y;
                const question = `Risolvi il sistema lineare:\n{ x + y = ${s}\n{ x - y = ${d}`;
                const opt1 = `x = ${x}, y = ${y}`;
                const opt2 = `x = ${y}, y = ${x}`;
                const opt3 = `x = ${x + 1}, y = ${y - 1}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        medio: [
            // Equazione di 2° Grado Media (trinomio intero)
            function() {
                const x1 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1); // -4 a 4
                let x2 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1);
                while (x1 === x2 || x1 === -x2) { x2 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1); }
                const s = x1 + x2;
                const p = x1 * x2;
                const eq = `x² ${s >= 0 ? '- ' + s : '+ ' + Math.abs(s)}x ${p >= 0 ? '+ ' + p : '- ' + Math.abs(p)} = 0`;
                const min = Math.min(x1, x2);
                const max = Math.max(x1, x2);
                const opt1 = `x = ${min} e x = ${max}`;
                const opt2 = `x = ${-min} e x = ${-max}`;
                const opt3 = `x = ${min + 1} e x = ${max - 1}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question: `Risolvi l'equazione:\n${eq}`, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Disequazione 2° Grado Media
            function() {
                const x1 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 2) + 1); // -2 o -1 o 1 o 2
                const x2 = x1 + Math.floor(Math.random() * 3) + 2; // x2 > x1
                const s = x1 + x2;
                const p = x1 * x2;
                const eq = `x² ${s >= 0 ? '- ' + s : '+ ' + Math.abs(s)}x ${p >= 0 ? '+ ' + p : '- ' + Math.abs(p)} < 0`;
                const opt1 = `${x1} < x < ${x2}`;
                const opt2 = `x < ${x1} o x > ${x2}`;
                const opt3 = `${x1} ≤ x ≤ ${x2}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question: `Risolvi la disequazione:\n${eq}`, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Radicali Medio
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2-5 (es. sqrt(a^2 * 3) -> a*sqrt(3))
                const aSq = a * a;
                const val = aSq * 3;
                const question = `Semplifica il radicale:\n√(${val})`;
                const opt1 = `${a}√3`;
                const opt2 = `3√${a}`;
                const opt3 = `${aSq}√3`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        difficile: [
            // Equazione di 2° Grado Difficile (frazionaria)
            function() {
                const x = Math.floor(Math.random() * 3) + 2; // 2 - 4
                // x - 1/x = (x^2 - 1)/x
                const num = x*x - 1;
                const question = `Risolvi l'equazione di 2° grado:\nx - 1/x = ${num}/${x}`;
                const opt1 = `x = ${x} e x = -1/${x}`;
                const opt2 = `x = ${x} e x = -${x}`;
                const opt3 = `x = ${x}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Disequazione Fratta Difficile
            function() {
                const a = Math.floor(Math.random() * 2) + 2; // 2 o 3
                const aSq = a * a;
                const question = `Risolvi la disequazione fratta:\n(x² - ${aSq}) / (x - 1) > 0\n(supponendo x ≠ 1)`;
                const opt1 = `-${a} < x < 1 oppure x > ${a}`;
                const opt2 = `x < -${a} oppure x > ${a}`;
                const opt3 = `1 < x < ${a}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Radicali (Razionalizzazione) Difficile
            function() {
                const a = Math.floor(Math.random() * 3) + 2; // 2 - 4 (es. 1 / (sqrt(a+1) - sqrt(a)))
                const a1 = a + 1;
                const question = `Razionalizza la frazione:\n1 / (√${a1} - √${a})`;
                const opt1 = `√${a1} + √${a}`;
                const opt2 = `√${a1} - √${a}`;
                const opt3 = `√${a1 * a}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ]
    },

    // ----------------------------------------------------------------------
    // CLASSE TERZA: Geometria Analitica (Rette, Circonferenze, Parabole, Ellissi, Toniche)
    // ----------------------------------------------------------------------
    3: {
        facile: [
            // Rette Facile (pendenza)
            function() {
                const x1 = Math.floor(Math.random() * 3) + 1;
                const x2 = x1 + Math.floor(Math.random() * 3) + 1;
                const y1 = Math.floor(Math.random() * 4) + 1;
                const m = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
                const y2 = y1 + m * (x2 - x1);
                const question = `Trova il coefficiente angolare (m) della retta passante per A(${x1}, ${y1}) e B(${x2}, ${y2}):`;
                const opt1 = `m = ${m}`;
                const opt2 = `m = ${-m}`;
                const opt3 = `m = ${m === 1 ? 2 : (m === -1 ? -2 : `1/${m}`)}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Circonferenza Facile (Centro)
            function() {
                const x0 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 2);
                let y0 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 2);
                while (Math.abs(x0) === Math.abs(y0)) { y0 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 2); }
                const r = Math.floor(Math.random() * 3) + 2;
                const d = x0*x0 + y0*y0 - r*r;
                const eq = `x² + y² ${-2*x0 >= 0 ? '+ ' + (-2*x0) : '- ' + Math.abs(-2*x0)}x ${-2*y0 >= 0 ? '+ ' + (-2*y0) : '- ' + Math.abs(-2*y0)}y ${d >= 0 ? '+ ' + d : '- ' + Math.abs(d)} = 0`;
                const question = `Qual è il centro della circonferenza di equazione:\n${eq}?`;
                const opt1 = `C(${x0}, ${y0})`;
                const opt2 = `C(${-x0}, ${-y0})`;
                const opt3 = `C(${y0}, ${x0})`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Ellisse Facile (Assi)
            function() {
                const a = Math.floor(Math.random() * 5) + 3;
                let b = Math.floor(Math.random() * 5) + 3;
                while (a === b) { b = Math.floor(Math.random() * 5) + 3; }
                const question = `Trova i semiassi a e b dell'ellisse:\nx²/${a*a} + y²/${b*b} = 1`;
                const opt1 = `a = ${a}, b = ${b}`;
                const opt2 = `a = ${a*a}, b = ${b*b}`;
                const opt3 = `a = ${b}, b = ${a}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        medio: [
            // Retta Media (Parallela)
            function() {
                const x0 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
                const y0 = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
                const m = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
                const qParallel = y0 - (m * x0);
                const signM = m === 1 ? '' : (m === -1 ? '-' : m);
                const question = `Trova l'equazione della retta passante per P(${x0}, ${y0}) e parallela a y = ${signM}x + 2:`;
                const opt1 = `y = ${signM}x ${qParallel >= 0 ? '+ ' + qParallel : '- ' + Math.abs(qParallel)}`;
                const opt2 = `y = ${signM}x ${qParallel >= 0 ? '- ' + qParallel : '+ ' + Math.abs(qParallel)}`;
                const opt3 = `y = ${m === 1 ? '-' : (m === -1 ? '' : -m)}x ${qParallel >= 0 ? '+ ' + qParallel : '- ' + Math.abs(qParallel)}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Parabola Media (Fuoco)
            function() {
                const a = Math.floor(Math.random() * 4) + 1; // 1-4
                const fVal = `1/${4*a}`;
                const question = `Trova la parabola con fuoco opposto rispetto all'asse x e stesso vertice di y = ${a === 1 ? '' : a}x² (fuoco in (0, ${fVal})):`;
                const opt1 = `y = -${a === 1 ? '' : a}x²`;
                const opt2 = `y = -${2*a}x²`;
                const opt3 = `y = ${a === 1 ? '' : a}x² - 1/${2*a}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Ellisse Media (Fuochi)
            function() {
                const pairs = [
                    {A: 25, B: 16, c: 3, horiz: true},
                    {A: 16, B: 25, c: 3, horiz: false},
                    {A: 25, B: 9, c: 4, horiz: true},
                    {A: 9, B: 25, c: 4, horiz: false}
                ];
                const choice = pairs[Math.floor(Math.random() * pairs.length)];
                const question = `Quali sono i fuochi dell'ellisse:\nx²/${choice.A} + y²/${choice.B} = 1?`;
                let opt1, opt2, opt3;
                if (choice.horiz) {
                    opt1 = `F₁( -${choice.c}, 0 ) e F₂( ${choice.c}, 0 )`;
                    opt2 = `F₁( 0, -${choice.c} ) e F₂( 0, ${choice.c} )`;
                    opt3 = `F₁( -${Math.sqrt(choice.A+choice.B).toFixed(0)}, 0 ) e F₂( ${Math.sqrt(choice.A+choice.B).toFixed(0)}, 0 )`;
                } else {
                    opt1 = `F₁( 0, -${choice.c} ) e F₂( 0, ${choice.c} )`;
                    opt2 = `F₁( -${choice.c}, 0 ) e F₂( ${choice.c}, 0 )`;
                    opt3 = `F₁( 0, -${Math.sqrt(choice.A+choice.B).toFixed(0)} ) e F₂( 0, ${Math.sqrt(choice.A+choice.B).toFixed(0)} )`;
                }
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        difficile: [
            // Rette Difficile (Distanza punto-retta)
            function() {
                // P(x0, y0), retta ax + by + c = 0. Scegliamo valori comodi per d = |ax0 + by0 + c| / sqrt(a^2 + b^2)
                // Usiamo a=3, b=4 (denominatore sqrt(9+16)=5)
                const x0 = 1, y0 = 2; // punto
                // Retta: 3x + 4y + c = 0. d = |3(1) + 4(2) + c| / 5 = |11 + c| / 5.
                // Scegliamo c = 4 -> d = 15/5 = 3
                const question = `Trova la distanza del punto P(1, 2) dalla retta di equazione:\n3x + 4y + 4 = 0`;
                const opt1 = `3`;
                const opt2 = `15`;
                const opt3 = `5`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Toniche Difficile (Classificazione Generale)
            function() {
                // Classificazione delle coniche implicite. Per non ripetere, usiamo genConicType
                return genConicType();
            },
            // Parabola Difficile (Vertice completo)
            function() {
                const a = 1;
                const b = (Math.random() > 0.5 ? 2 : -2) * (Math.floor(Math.random() * 3) + 1); // e.g. +-2, +-4, +-6
                const c = Math.floor(Math.random() * 5) + 1;
                // y = ax^2 + bx + c. xV = -b/2a = -b/2. yV = c - b^2/4
                const xV = -b / 2;
                const yV = c - (b*b)/4;
                const question = `Qual è il vertice V della parabola di equazione:\ny = x² ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}?`;
                const opt1 = `V(${xV}, ${yV})`;
                const opt2 = `V(${-xV}, ${yV})`;
                const opt3 = `V(${xV}, ${c + (b*b)/4})`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ]
    },

    // ----------------------------------------------------------------------
    // CLASSE QUARTA: Logaritmi, Esponenziali, Goniometria, Limiti base
    // ----------------------------------------------------------------------
    4: {
        facile: [
            // Logaritmi Facile (Diretto)
            function() {
                const base = [2, 3, 5][Math.floor(Math.random() * 3)];
                const exp = Math.floor(Math.random() * 3) + 2;
                const val = Math.pow(base, exp);
                const question = `Calcola il valore del logaritmo:\nlog_${base}(${val})`;
                const opt1 = `${exp}`;
                const opt2 = `${exp - 1}`;
                const opt3 = `${exp + 1}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Esponenziali Facile
            function() {
                const base = [2, 3, 5][Math.floor(Math.random() * 3)];
                const x = Math.floor(Math.random() * 4) + 2; // 2-5
                const val = Math.pow(base, x);
                const question = `Risolvi l'equazione esponenziale:\n${base}^x = ${val}`;
                const opt1 = `x = ${x}`;
                const opt2 = `x = -${x}`;
                const opt3 = `x = ${x - 1}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Goniometria Facile (Equazione base)
            function() {
                const choices = [
                    {val: '1/2', ans: 'π/6 + 2kπ  e  5/6π + 2kπ', f: 'sin(x)'},
                    {val: '√2/2', ans: 'π/4 + 2kπ  e  3/4π + 2kπ', f: 'sin(x)'},
                    {val: '1/2', ans: '±π/3 + 2kπ', f: 'cos(x)'}
                ];
                const choice = choices[Math.floor(Math.random() * choices.length)];
                const question = `Risolvi l'equazione goniometrica elementare:\n${choice.f} = ${choice.val}`;
                const opt1 = choice.ans;
                const opt2 = choice.ans.replace('π', '2π');
                const opt3 = `Nessuna soluzione`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        medio: [
            // Logaritmi Medio (Equazione logaritmica)
            function() {
                const x = Math.floor(Math.random() * 5) + 3; // 3 - 7
                const k = Math.floor(Math.random() * (x - 2)) + 1;
                const R = x * (x - k);
                const question = `Risolvi l'equazione logaritmica:\nlog₂(x) + log₂(x - ${k}) = log₂(${R})`;
                const opt1 = `x = ${x}`;
                const opt2 = `x = ${x} e x = -${x - k}`;
                const opt3 = `x = ${x - k}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Esponenziali Medio (Equazione riconducibile a 2° grado)
            function() {
                // 2^(2x) - 6·2^x + 8 = 0 -> (2^x - 2)(2^x - 4) = 0 -> x=1, x=2
                // Usiamo basi e costanti per avere soluzioni x1=1, x2=2
                const question = `Risolvi l'equazione esponenziale:\n2^(2x) - 6 · 2^x + 8 = 0`;
                const opt1 = `x = 1  e  x = 2`;
                const opt2 = `x = 2  e  x = 4`;
                const opt3 = `x = 0  e  x = 3`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Goniometria Medio (Equazione 2° Grado)
            function() {
                // 2sin²(x) - sin(x) = 0 -> sin(x)(2sin(x) - 1) = 0 -> sin(x)=0 o sin(x)=1/2
                const question = `Risolvi l'equazione nell'intervallo [0, 2π]:\n2·sin²(x) - sin(x) = 0`;
                const opt1 = `x = 0, π, 2π, π/6, 5/6π`;
                const opt2 = `x = π/6, 5/6π`;
                const opt3 = `x = 0, π, π/3, 2/3π`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        difficile: [
            // Logaritmi Difficile (Disequazione logaritmica)
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2 - 5
                const question = `Risolvi la disequazione logaritmica:\nlog₂(x - ${a}) < 3`;
                const limit = a + 8; // x - a < 8 -> x < a+8. Ma x-a > 0 -> x > a
                const opt1 = `${a} < x < ${limit}`;
                const opt2 = `x < ${limit}`;
                const opt3 = `${a} ≤ x ≤ ${limit}`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Limiti Base Difficile (Forma indeterminata)
            function() {
                const k = Math.floor(Math.random() * 7) + 2; // 2-8
                const question = `Calcola il limite notevole:\nlim (x → 0) [sin(${k}x) / x]`;
                const opt1 = `${k}`;
                const opt2 = `1`;
                const opt3 = `0`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Goniometria Difficile (Formula addizione)
            function() {
                const question = `Semplifica la seguente espressione goniometrica:\nsin(x + π/4) - cos(x - π/4)`;
                const opt1 = `0`;
                const opt2 = `√2 · sin(x)`;
                const opt3 = `2 · sin(x)`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ]
    },

    // ----------------------------------------------------------------------
    // CLASSE QUINTA: Limiti avanzati, Derivate, Integrali, Studio Funzioni
    // ----------------------------------------------------------------------
    5: {
        facile: [
            // Limite Facile (Rimozione singolarità)
            function() {
                const c = Math.floor(Math.random() * 4) + 2; // 2-5
                const cSq = c*c;
                const question = `Calcola il limite:\nlim (x → ${c}) [ (x² - ${cSq}) / (x - ${c}) ]`;
                const opt1 = `${2*c}`;
                const opt2 = `${c}`;
                const opt3 = `∞`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Derivate Facile
            function() {
                const a = Math.floor(Math.random() * 6) + 3; // 3-8
                const question = `Qual è la derivata prima della funzione:\nf(x) = e^(${a}x)?`;
                const opt1 = `${a} · e^(${a}x)`;
                const opt2 = `e^(${a}x)`;
                const opt3 = `1/${a} · e^(${a}x)`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Integrali Facile
            function() {
                const n = Math.floor(Math.random() * 3) + 2; // 2-4
                const question = `Calcola l'integrale indefinito:\n∫ x^${n} dx`;
                const opt1 = `x^${n+1}/${n+1} + c`;
                const opt2 = `${n}x^${n-1} + c`;
                const opt3 = `x^${n+1} + c`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        medio: [
            // Limite Medio (Limite Neperiano)
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2-5
                const b = Math.floor(Math.random() * 3) + 2; // 2-4
                const question = `Calcola il limite notevole:\nlim (x → ∞) [ (1 + ${a}/x)^(${b}x) ]`;
                const opt1 = `e^${a*b}`;
                const opt2 = `e^${a+b}`;
                const opt3 = `e^(${a}/${b})`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Derivata Media (Prodotto)
            function() {
                const question = `Qual è la derivata prima della funzione:\nf(x) = x · ln(x)?`;
                const opt1 = `ln(x) + 1`;
                const opt2 = `ln(x)`;
                const opt3 = `1`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Integrale Medio (Logaritmico)
            function() {
                const a = Math.floor(Math.random() * 8) + 2;
                const question = `Calcola l'integrale indefinito:\n∫ (2x) / (x² + ${a}) dx`;
                const opt1 = `ln(x² + ${a}) + c`;
                const opt2 = `1/(x² + ${a}) + c`;
                const opt3 = `x² · ln(x² + ${a}) + c`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ],
        difficile: [
            // Limiti Difficile (Hopital)
            function() {
                const question = `Calcola il limite (utilizzando De L'Hopital):\nlim (x → 0) [ (e^x - x - 1) / x² ]`;
                const opt1 = `1/2`;
                const opt2 = `1`;
                const opt3 = `0`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Derivata Difficile (Composta)
            function() {
                const a = Math.floor(Math.random() * 4) + 2; // 2-5
                const question = `Qual è la derivata della funzione composta:\nf(x) = ln(sin(${a}x))?`;
                const opt1 = `${a} · cotg(${a}x)`;
                const opt2 = `${a} · tg(${a}x)`;
                const opt3 = `1/sin(${a}x)`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            },
            // Integrali Difficile (Definito per parti)
            // int_0^1 x e^x dx = [x e^x]_0^1 - int_0^1 e^x dx = e - (e - 1) = 1
            function() {
                const question = `Calcola l'integrale definito (integrazione per parti):\n∫ (da 0 a 1) di [ x · e^x ] dx`;
                const opt1 = `1`;
                const opt2 = `e - 1`;
                const opt3 = `e`;
                const options = [opt1, opt2, opt3];
                const originalCorrect = options[0];
                shuffleArray(options);
                return { question, options, correctIndex: options.indexOf(originalCorrect) };
            }
        ]
    }
};

// Generatore di coniche ereditato per coniche generiche in Classe 3
function genConicType() {
    const types = ['circle', 'ellipse', 'hyperbola', 'parabola'];
    const type = types[Math.floor(Math.random() * types.length)];
    let A = 0, B = 0;
    const C = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 6) + 2);
    const D = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 6) + 2);
    const E = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 9) + 1);

    if (type === 'circle') {
        const val = Math.floor(Math.random() * 3) + 2;
        A = val; B = val;
    } else if (type === 'ellipse') {
        A = Math.floor(Math.random() * 3) + 2;
        B = A + Math.floor(Math.random() * 2) + 1;
    } else if (type === 'hyperbola') {
        A = Math.floor(Math.random() * 3) + 2;
        B = -(Math.floor(Math.random() * 3) + 2);
    } else {
        if (Math.random() > 0.5) { A = Math.floor(Math.random() * 3) + 2; B = 0; }
        else { A = 0; B = Math.floor(Math.random() * 3) + 2; }
    }

    const signA = A === 0 ? '' : `${A}x²`;
    const signB = B === 0 ? '' : `${B > 0 ? (A === 0 ? '' : '+ ') + B : '- ' + Math.abs(B)}y²`;
    const signC = C >= 0 ? `+ ${C}x` : `- ${Math.abs(C)}x`;
    const signD = D >= 0 ? `+ ${D}y` : `- ${Math.abs(D)}y`;
    const signE = E >= 0 ? `+ ${E}` : `- ${Math.abs(E)}`;
    const eq = `${signA} ${signB} ${signC} ${signD} ${signE} = 0`.replace(/\s+/g, ' ').trim();
    
    // Rispettiamo la dicitura comica richiesta dall'utente (conica -> tonica)
    const question = `Quale tonica rappresenta l'equazione:\n${eq}?`;

    let opt1 = "", opt2 = "", opt3 = "";
    if (type === 'circle') {
        opt1 = "Una Circonferenza"; opt2 = "Un'Ellisse"; opt3 = "Un'Iperbole";
    } else if (type === 'ellipse') {
        opt1 = "Un'Ellisse"; opt2 = "Una Circonferenza"; opt3 = "Una Parabola";
    } else if (type === 'hyperbola') {
        opt1 = "Un'Iperbole"; opt2 = "Un'Ellisse"; opt3 = "Una Parabola";
    } else {
        opt1 = "Una Parabola"; opt2 = "Un'Iperbole"; opt3 = "Un'Ellisse";
    }

    const options = [opt1, opt2, opt3];
    const originalCorrect = options[0];
    shuffleArray(options);
    return { question, options, correctIndex: options.indexOf(originalCorrect) };
}


// ==========================================================================
// CONFIGURAZIONE GIOCO: SELEZIONE LIVELLO & CLASSE
// ==========================================================================
let selectedClass = "1";
let selectedDifficulty = "medio";

// Gestione click sui bottoni di selezione
document.querySelectorAll('#class-group .setup-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        playSound('click');
        document.querySelectorAll('#class-group .setup-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedClass = btn.getAttribute('data-value');
    });
});

document.querySelectorAll('#diff-group .setup-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        playSound('click');
        document.querySelectorAll('#diff-group .setup-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDifficulty = btn.getAttribute('data-value');
    });
});


// ==========================================================================
// LOGICA DI FLUSSO DEL QUIZ
// ==========================================================================
let quizData = [];
const TOTAL_QUESTIONS_PER_GAME = 20;

let currentQuestionIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let isAnsweringBlocked = false;

// Audio Context (creato pigramente dopo la prima interazione dell'utente)
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Sintetizzatore per gli Effetti Sonori
function playSound(type) {
    try {
        initAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;

        if (type === 'click') {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

            osc.start(now);
            osc.stop(now + 0.1);
        } 
        else if (type === 'correct') {
            const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
            notes.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.connect(gain);
                gain.connect(audioCtx.destination);

                const noteTime = now + (idx * 0.08);
                osc.frequency.setValueAtTime(freq, noteTime);
                gain.gain.setValueAtTime(0.12, noteTime);
                gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);

                osc.start(noteTime);
                osc.stop(noteTime + 0.3);
            });
        } 
        else if (type === 'wrong') {
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc1.type = 'sawtooth';
            osc2.type = 'sawtooth';
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(audioCtx.destination);

            osc1.frequency.setValueAtTime(130, now);
            osc1.frequency.linearRampToValueAtTime(80, now + 0.4);
            osc2.frequency.setValueAtTime(135, now);
            osc2.frequency.linearRampToValueAtTime(83, now + 0.4);

            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + 0.4);
            osc2.stop(now + 0.4);
        }
        else if (type === 'victory') {
            const melody = [
                { f: 523.25, d: 0.1 }, // C5
                { f: 523.25, d: 0.1 },
                { f: 523.25, d: 0.1 },
                { f: 523.25, d: 0.2 },
                { f: 659.25, d: 0.2 }, // E5
                { f: 587.33, d: 0.2 }, // D5
                { f: 659.25, d: 0.2 }, // E5
                { f: 698.46, d: 0.2 }, // F5
                { f: 783.99, d: 0.5 }  // G5
            ];
            let elapsed = 0;
            melody.forEach(note => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.connect(gain);
                gain.connect(audioCtx.destination);

                const noteTime = now + elapsed;
                osc.frequency.setValueAtTime(note.f, noteTime);
                gain.gain.setValueAtTime(0.12, noteTime);
                gain.gain.exponentialRampToValueAtTime(0.001, noteTime + note.d - 0.02);

                osc.start(noteTime);
                osc.stop(noteTime + note.d);
                elapsed += note.d;
            });
        }
    } catch (e) {
        console.error("Audio bloccato o non supportato", e);
    }
}

// Generazione della sessione di 20 domande basata su Classe e Difficoltà
function generateSessionQuestions() {
    const poolGenerators = generators[selectedClass][selectedDifficulty];
    let tempPool = [];
    
    // Per avere 20 domande, estraiamo a turno un generatore dal pool della classe/difficoltà
    // e lo eseguiamo per ricavare la domanda. Visto che ogni generatore genera
    // numeri casuali con logiche matematiche coerenti, si otterranno domande sempre diverse
    for (let i = 0; i < TOTAL_QUESTIONS_PER_GAME; i++) {
        // Seleziona un generatore a rotazione/casuale dal pool disponibile
        const genFunc = poolGenerators[i % poolGenerators.length];
        tempPool.push(genFunc());
    }
    
    // Mescoliamo per evitare che domande dello stesso tipo appaiano a blocchi fissi
    shuffleArray(tempPool);
    quizData = tempPool;
}

// Schermate e Interfaccia
const startBtn = document.getElementById('start-button');
const restartBtn = document.getElementById('restart-button');
const curtainScreen = document.getElementById('curtain-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackText = document.getElementById('feedback-text');

const classroomInfoEl = document.getElementById('classroom-info');
const questionNumberEl = document.getElementById('question-number');
const progressBarFillEl = document.getElementById('progress-bar-fill');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const correctCountEl = document.getElementById('correct-count');
const wrongCountEl = document.getElementById('wrong-count');
const resultMetaEl = document.getElementById('result-meta');
const finalGradeEl = document.getElementById('final-grade');
const gradeCommentEl = document.getElementById('grade-comment');

// Avvio Gioco
startBtn.addEventListener('click', () => {
    playSound('click');
    curtainScreen.classList.add('opened');
    
    setTimeout(() => {
        curtainScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        startQuiz();
    }, 2000); // 2 secondi per far scivolare via le tende realistiche
});

// Restart Gioco
restartBtn.addEventListener('click', () => {
    playSound('click');
    resultScreen.classList.add('hidden');
    curtainScreen.classList.remove('opened', 'hidden');
    initGlitter();
});

function startQuiz() {
    currentQuestionIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    isAnsweringBlocked = false;
    
    // Imposta info intestazione
    classroomInfoEl.textContent = `Classe ${selectedClass}ª - ${selectedDifficulty}`;
    
    // Genera 20 domande matematiche per la classe e difficoltà selezionate
    generateSessionQuestions();
    
    loadQuestion();
}

function loadQuestion() {
    isAnsweringBlocked = false;
    const currentQuestion = quizData[currentQuestionIndex];

    // Aggiorna indicatori
    questionNumberEl.textContent = `Domanda ${currentQuestionIndex + 1} di ${TOTAL_QUESTIONS_PER_GAME}`;
    const progressPercent = ((currentQuestionIndex + 1) / TOTAL_QUESTIONS_PER_GAME) * 100;
    progressBarFillEl.style.width = `${progressPercent}%`;

    // Carica testo domanda
    questionTextEl.innerHTML = currentQuestion.question.replace(/\n/g, '<br>');

    // Carica risposte
    const optionBtns = optionsContainer.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, idx) => {
        btn.textContent = currentQuestion.options[idx];
        btn.className = 'option-btn'; // Resetta classi di esito
    });
}

// Clic sulle opzioni
optionsContainer.addEventListener('click', (e) => {
    const clickedBtn = e.target.closest('.option-btn');
    if (!clickedBtn || isAnsweringBlocked) return;

    isAnsweringBlocked = true;
    const selectedIndex = parseInt(clickedBtn.getAttribute('data-index'), 10);
    const currentQuestion = quizData[currentQuestionIndex];
    const optionBtns = optionsContainer.querySelectorAll('.option-btn');

    if (selectedIndex === currentQuestion.correctIndex) {
        // CORRETTO
        correctCount++;
        playSound('correct');
        clickedBtn.classList.add('correct-choice');
        
        feedbackText.textContent = "CORRETTO";
        feedbackOverlay.className = "correct-anim";
        feedbackOverlay.classList.remove('hidden');
        
        // Esplosione stardust fluida dal centro del bottone
        const btnRect = clickedBtn.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        spawnBurst(
            btnRect.left + btnRect.width / 2 - canvasRect.left,
            btnRect.top + btnRect.height / 2 - canvasRect.top,
            35
        );
    } else {
        // NO DIAMINE!
        wrongCount++;
        playSound('wrong');
        clickedBtn.classList.add('wrong-choice');
        optionBtns[currentQuestion.correctIndex].classList.add('correct-choice');

        feedbackText.textContent = "NO DIAMINE!";
        feedbackOverlay.className = "wrong-anim";
        feedbackOverlay.classList.remove('hidden');
    }

    setTimeout(() => {
        feedbackOverlay.classList.add('hidden');
        feedbackOverlay.className = 'hidden';
        
        currentQuestionIndex++;
        if (currentQuestionIndex < TOTAL_QUESTIONS_PER_GAME) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1800);
});

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    correctCountEl.textContent = correctCount;
    wrongCountEl.textContent = wrongCount;
    resultMetaEl.textContent = `${selectedClass}ª Classe - ${selectedDifficulty}`;

    // Voto finale in decimi
    const vote = Math.round((correctCount / TOTAL_QUESTIONS_PER_GAME) * 10);
    let gradeText = "";
    let commentText = "";

    if (correctCount === TOTAL_QUESTIONS_PER_GAME) {
        gradeText = "10 e Lode! 👑";
        commentText = `Venti risposte esatte su venti al livello ${selectedDifficulty.toUpperCase()}! La prof. Chechu ti incorona miglior studente del Liceo!`;
        playSound('victory');
    } else if (correctCount >= 16) {
        gradeText = `Ottimo! (${vote}/10) 🎓`;
        commentText = `Fantastico! Hai superato brillantemente il programma della classe ${selectedClass}ª con difficoltà ${selectedDifficulty}.`;
        playSound('victory');
    } else if (correctCount >= 12) {
        gradeText = `Promosso (${vote}/10) 👍`;
        commentText = `Buona preparazione per la classe ${selectedClass}ª. Chechu approva la tua performance!`;
        playSound('victory');
    } else if (correctCount >= 8) {
        gradeText = `Rimandato (${vote}/10) ⏳`;
        commentText = `Non ci siamo per il livello ${selectedDifficulty}. C'è qualche lacuna sul programma di ${selectedClass}ª classe. Studia per il recupero!`;
    } else {
        gradeText = `Bocciato! (${vote}/10) ❌`;
        commentText = `NO DIAMINE! Meno della metà delle risposte esatte. Chechu consiglia caldamente di rifare l'anno di studio!`;
    }

    finalGradeEl.textContent = gradeText;
    gradeCommentEl.textContent = commentText;
}

// Inizializzazione
window.addEventListener('load', () => {
    resizeCanvas();
    initGlitter();
    animateGlitter();
});

window.addEventListener('resize', () => {
    resizeCanvas();
});
