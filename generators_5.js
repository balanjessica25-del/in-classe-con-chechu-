// ============================================================
//  GENERATORS – CLASSE 5  (Liceo Scientifico – Analisi Matematica)
// ============================================================

/* ---------- Fisher-Yates shuffle ---------- */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- helpers ---------- */
function randInt(a, b) {                       // inclusive [a,b]
  return Math.floor(Math.random() * (b - a + 1)) + a;
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  n /= g; d /= g;
  return d === 1 ? `${n}` : `${n}/${d}`;
}
function factorial(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
function comb(n, k) { return factorial(n) / (factorial(k) * factorial(n - k)); }

// ============================================================
//                        F A C I L E
// ============================================================

/* 1 ── Limite razionale semplice  lim(x→a) (x²−a²)/(x−a) = 2a */
function limRazionaleFacile() {
  const a = randInt(2, 12);
  const correct = `${2 * a}`;
  const w1 = `${a * a}`;           // confonde con a²
  const w2 = `${a}`;               // confonde con a
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: lim(x→${a}) (x² − ${a * a}) / (x − ${a})`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 2 ── Derivata potenza  d/dx(x^n) = n·x^(n−1) */
function derivataPotenzaFacile() {
  const n = randInt(3, 9);
  const correct = `${n}x^${n - 1}`;
  const w1 = `x^${n - 1}`;                // dimentica coefficiente
  const w2 = `${n + 1}x^${n}`;            // incrementa invece di decrementare
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = x^${n}`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 3 ── Integrale potenza  ∫x^n dx = x^(n+1)/(n+1) + C */
function integralePotenzaFacile() {
  const n = randInt(2, 8);
  const correct = `x^${n + 1}/${n + 1} + C`;
  const w1 = `x^${n + 1}/${n} + C`;       // denominatore sbagliato
  const w2 = `x^${n + 1}/${n + 1}`;       // dimentica +C
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola l'integrale indefinito: ∫ x^${n} dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 4 ── Dominio di ln(ax + b) → x > −b/a */
function dominioLnFacile() {
  const a = randInt(2, 7);
  const b = randInt(1, 15);
  // ax + b > 0  ⟹  x > -b/a
  const correct = `x > ${frac(-b, a)}`;
  const w1 = `x > ${frac(b, a)}`;         // segno sbagliato
  const w2 = `x ≥ ${frac(-b, a)}`;        // confonde stretto con largo
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Qual è il dominio di f(x) = ln(${a}x + ${b})?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 5 ── Dominio di √(ax + b) → x ≥ −b/a */
function dominioRadiceFacile() {
  const a = randInt(2, 7);
  const b = randInt(1, 15);
  const correct = `x ≥ ${frac(-b, a)}`;
  const w1 = `x > ${frac(-b, a)}`;        // stretto anziché largo
  const w2 = `x ≥ ${frac(b, a)}`;         // segno sbagliato
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Qual è il dominio di f(x) = √(${a}x + ${b})?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 6 ── Derivata sin / cos semplice */
function derivataTrigFacile() {
  const which = pick(['sin', 'cos']);
  if (which === 'sin') {
    const correct = 'cos(x)';
    const w1 = '−cos(x)';    // segno
    const w2 = 'sin(x)';     // non cambia
    const options = [correct, w1, w2];
    const oc = options[0];
    shuffleArray(options);
    return { question: 'Calcola la derivata di f(x) = sin(x)', options, correctIndex: options.indexOf(oc) };
  } else {
    const correct = '−sin(x)';
    const w1 = 'sin(x)';     // segno
    const w2 = 'cos(x)';     // non cambia
    const options = [correct, w1, w2];
    const oc = options[0];
    shuffleArray(options);
    return { question: 'Calcola la derivata di f(x) = cos(x)', options, correctIndex: options.indexOf(oc) };
  }
}

/* 7 ── Derivata e^(ax) = a·e^(ax) */
function derivataExpFacile() {
  const a = randInt(2, 9);
  const correct = `${a}e^(${a}x)`;
  const w1 = `e^(${a}x)`;                  // dimentica catena
  const w2 = `${a}e^(x)`;                  // toglie coeff nell'esponente
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = e^(${a}x)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 8 ── Integrale definito semplice  ∫₀ᵃ x dx = a²/2 */
function integraleDefinitoFacile() {
  const a = randInt(2, 8);
  const val = a * a;
  const correct = frac(val, 2);
  const w1 = `${val}`;                      // dimentica /2
  const w2 = `${a}`;                         // confonde
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: ∫₀^${a} x dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 9 ── Tipo di discontinuità – eliminabile */
function discontinuitaFacile() {
  const a = randInt(1, 7);
  const a2 = a * a;
  const correct = 'Discontinuità eliminabile (prima specie)';
  const w1 = 'Discontinuità di seconda specie';
  const w2 = 'Discontinuità di salto (prima specie)';
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `f(x) = (x² − ${a2})/(x − ${a}) per x ≠ ${a}, f(${a}) = 0. Che tipo di discontinuità ha f in x = ${a}?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 10 ── Intersezione con asse y */
function intersezioneYFacile() {
  const a = randInt(1, 6);
  const b = randInt(-8, 8);
  const c = randInt(-9, 9);
  // f(x) = ax² + bx + c  ⟹  f(0) = c
  const correct = `(0, ${c})`;
  const w1 = `(0, ${b})`;
  const w2 = `(${c}, 0)`;         // confonde x e y
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Trova l'intersezione con l'asse y di f(x) = ${a}x² ${b >= 0 ? '+' : '−'} ${Math.abs(b)}x ${c >= 0 ? '+' : '−'} ${Math.abs(c)}`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 11 ── Permutazioni semplici */
function permutazioniFacile() {
  const n = randInt(4, 7);
  const correct = `${factorial(n)}`;
  const w1 = `${Math.pow(n, 2)}`;
  const w2 = `${Math.pow(2, n)}`;
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `In quanti modi si possono disporre ${n} oggetti distinti in fila?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 12 ── Probabilità semplice */
function probabilitaFacile() {
  const tot = pick([10, 12, 15, 20]);
  const fav = randInt(2, tot - 2);
  const g = gcd(fav, tot);
  const correct = frac(fav, tot);
  const w1 = frac(tot - fav, tot);          // complementare
  const w2 = frac(fav, tot - fav);          // casi fav / sfav
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Un'urna contiene ${tot} palline di cui ${fav} rosse. Qual è la probabilità di estrarre una pallina rossa?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 13 ── Derivata di una somma  d/dx(ax^n + bx^m) */
function derivataSommaFacile() {
  const a = randInt(2, 7);
  const n = randInt(3, 6);
  const b = randInt(2, 7);
  const m = randInt(2, n - 1);
  const correct = `${a * n}x^${n - 1} + ${b * m}x^${m - 1}`;
  const w1 = `${a}x^${n - 1} + ${b}x^${m - 1}`;               // dimentica coeff
  const w2 = `${a * n}x^${n} + ${b * m}x^${m}`;                // non decrementa esponente
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = ${a}x^${n} + ${b}x^${m}`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 14 ── Segno di f(x) = (x − a)(x − b) */
function segnoFunzioneFacile() {
  let a = randInt(-5, 2);
  let b = randInt(a + 2, 8);
  const correct = `f(x) > 0 per x < ${a} oppure x > ${b}`;
  const w1 = `f(x) > 0 per ${a} < x < ${b}`;            // invertito
  const w2 = `f(x) > 0 per x > ${a}`;                     // solo una radice
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Determina dove f(x) = (x − ${a >= 0 ? a : '(' + a + ')'})(x − ${b}) è positiva`,
    options,
    correctIndex: options.indexOf(oc)
  };
}


// ============================================================
//                        M E D I O
// ============================================================

/* 1 ── Limite notevole  lim(x→∞)(1 + a/x)^(bx) = e^(ab) */
function limNotevoleMedio() {
  const a = randInt(2, 9);
  const b = randInt(2, 7);
  const ab = a * b;
  const correct = `e^${ab}`;
  const w1 = `e^${a}`;           // dimentica b
  const w2 = `e^${b}`;           // dimentica a
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: lim(x→+∞) (1 + ${a}/x)^(${b}x)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 2 ── Derivata prodotto  d/dx(x·ln(x)) = ln(x) + 1 */
function derivataProdottoMedio() {
  const a = randInt(2, 8);
  // d/dx(a·x·ln(x)) = a·(ln(x) + 1)
  const correct = `${a}·(ln(x) + 1)`;
  const w1 = `${a}·ln(x)`;                  // dimentica il termine 1
  const w2 = `${a}/x`;                       // deriva solo ln(x) e moltiplica
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = ${a}x·ln(x)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 3 ── Integrale ∫ f'/f dx = ln|f| + C */
function integraleLogMedio() {
  const a = randInt(2, 7);
  const b = randInt(1, 12);
  // ∫ a/(ax + b) dx = ln|ax + b| + C
  const correct = `ln|${a}x + ${b}| + C`;
  const w1 = `${a}·ln|${a}x + ${b}| + C`;        // moltiplica per a
  const w2 = `ln|${a}x + ${b}|`;                   // dimentica +C
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: ∫ ${a}/(${a}x + ${b}) dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 4 ── Asintoto orizzontale  lim(x→∞) (ax² + b)/(cx² + d) = a/c */
function asintotoOrizzMedio() {
  const a = randInt(2, 9);
  const c = randInt(2, 9);
  const b = randInt(1, 10);
  const d = randInt(1, 10);
  const correct = `y = ${frac(a, c)}`;
  const w1 = `y = ${frac(b, d)}`;           // usa termini noti
  const w2 = `y = ${frac(a * b, c * d)}`;   // moltiplica tutto
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Trova l'asintoto orizzontale di f(x) = (${a}x² + ${b})/(${c}x² + ${d})`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 5 ── Condizioni di Rolle */
function rolleMedio() {
  const a = randInt(0, 4);
  const b = a + randInt(2, 6);
  // f(x) = (x-a)(x-b) = x²-(a+b)x+ab  → continua, derivabile, f(a)=f(b)=0
  const mid = frac(a + b, 2);
  const correct = `c = ${mid}`;
  const w1 = `c = ${a}`;                     // estremo sinistro
  const w2 = `c = ${b}`;                     // estremo destro
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `f(x) = (x − ${a})(x − ${b}) nell'intervallo [${a}, ${b}]. Trova il punto c del teorema di Rolle (dove f'(c) = 0).`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 6 ── Derivata quoziente  d/dx((ax + b)/(cx + d)) */
function derivataQuozienteMedio() {
  const a = randInt(2, 8);
  const b = randInt(1, 9);
  const c = randInt(1, 6);
  const d = randInt(1, 9);
  // = (a(cx+d) − c(ax+b)) / (cx+d)² = (ad − bc) / (cx+d)²
  const num = a * d - b * c;
  const correct = `${num}/(${c}x + ${d})²`;
  const w1 = `${a * d + b * c}/(${c}x + ${d})²`;     // somma anziché differenza
  const w2 = `${num}/(${c}x + ${d})`;                  // dimentica al quadrato
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = (${a}x + ${b})/(${c}x + ${d})`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 7 ── Integrale definito ∫₀ᵃ x² dx = a³/3 */
function intDefQuadMedio() {
  const a = randInt(2, 6);
  const val = a * a * a;
  const correct = frac(val, 3);
  const w1 = `${val}`;                      // dimentica /3
  const w2 = frac(a * a, 3);               // usa a² anziché a³
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: ∫₀^${a} x² dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 8 ── Chain rule  d/dx(sin(ax²)) = 2ax·cos(ax²) */
function chainRuleMedio() {
  const a = randInt(2, 7);
  const coeff = 2 * a;
  const correct = `${coeff}x·cos(${a}x²)`;
  const w1 = `cos(${a}x²)`;                           // dimentica catena
  const w2 = `${coeff}x·sin(${a}x²)`;                 // non cambia sin→cos
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = sin(${a}x²)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 9 ── Probabilità condizionata semplice */
function probabilitaCondMedio() {
  // P(A|B) = P(A∩B) / P(B)
  const pB_num = randInt(3, 8);
  const pB_den = 10;
  const pAB_num = randInt(1, pB_num - 1);
  const pAB_den = 10;
  // P(A|B) = pAB_num / pB_num
  const g1 = gcd(pAB_num, pB_num);
  const correct = frac(pAB_num, pB_num);
  const w1 = frac(pB_num, pAB_num > 0 ? pAB_num : 1);   // invertito
  const w2 = frac(pAB_num, pAB_den);                      // usa P(A∩B) direttamente
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Dati P(B) = ${frac(pB_num, pB_den)} e P(A ∩ B) = ${frac(pAB_num, pAB_den)}, calcola P(A|B).`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 10 ── Lagrange – trovare c */
function lagrangeMedio() {
  // f(x) = x²  su [a,b].  f'(c) = (f(b)-f(a))/(b-a) → 2c = (b²-a²)/(b-a) = a+b → c = (a+b)/2
  const a = randInt(0, 4);
  const b = a + randInt(2, 6);
  const correct = `c = ${frac(a + b, 2)}`;
  const w1 = `c = ${a + b}`;               // dimentica /2
  const w2 = `c = ${frac(b - a, 2)}`;      // usa differenza anziché somma
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `f(x) = x² nell'intervallo [${a}, ${b}]. Trova il punto c del teorema di Lagrange.`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 11 ── Combinazioni C(n,k) */
function combinazioniMedio() {
  const n = randInt(5, 10);
  const k = randInt(2, Math.min(4, n - 1));
  const val = comb(n, k);
  const correct = `${val}`;
  const w1 = `${factorial(n) / factorial(n - k)}`;    // disposizioni (senza /k!)
  const w2 = `${n * k}`;                               // prodotto
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Quante combinazioni di ${k} elementi si possono formare da un insieme di ${n} elementi? C(${n},${k}) = ?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 12 ── Concavità – segno di f'' */
function concavitaMedio() {
  const a = randInt(2, 6);
  // f(x) = ax³  ⟹  f''(x) = 6ax ⟹  convessa per x > 0, concava per x < 0
  const correct = 'Convessa (f′′ > 0) per x > 0, concava (f′′ < 0) per x < 0';
  const w1 = 'Concava per x > 0, convessa per x < 0';  // invertito
  const w2 = 'Sempre convessa';                           // sbagliato
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Studia la concavità di f(x) = ${a}x³`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 13 ── Limite trigonometrico  lim(x→0) sin(ax)/(bx) = a/b */
function limTrigMedio() {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const correct = frac(a, b);
  const w1 = frac(b, a);            // invertito
  const w2 = `${a * b}`;             // moltiplica
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: lim(x→0) sin(${a}x)/(${b}x)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 14 ── Derivata di ln(f(x)) = f'(x)/f(x) */
function derivataLnMedio() {
  const a = randInt(2, 8);
  const n = randInt(2, 5);
  // d/dx ln(ax^n) = (a·n·x^(n-1))/(ax^n) = n/x
  const correct = `${n}/x`;
  const w1 = `1/x`;                       // dimentica n
  const w2 = `${a * n}x^${n - 1}`;        // deriva l'argomento senza dividere
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = ln(${a}x^${n})  per x > 0`,
    options,
    correctIndex: options.indexOf(oc)
  };
}


// ============================================================
//                     D I F F I C I L E
// ============================================================

/* 1 ── L'Hôpital: lim(x→0)(e^(ax)−1−ax)/(x²) = a²/2 */
function limHopitalDiff() {
  const a = randInt(2, 7);
  const a2 = a * a;
  const correct = frac(a2, 2);
  const w1 = `${a2}`;              // dimentica /2
  const w2 = frac(a, 2);           // dimentica di elevare al quadrato
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola (con L'Hôpital): lim(x→0) (e^(${a}x) − 1 − ${a}x) / x²`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 2 ── Derivata composizione  d/dx[ln(sin(ax))] = a·cos(ax)/sin(ax) = a·cot(ax) */
function derivataCompDiff() {
  const a = randInt(2, 9);
  const correct = `${a}·cot(${a}x)`;
  const w1 = `cot(${a}x)`;                  // dimentica catena esterna
  const w2 = `${a}/sin(${a}x)`;             // dimentica cos nella catena
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = ln(sin(${a}x))`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 3 ── Integrazione per parti  ∫₀¹ x·eˣ dx = 1
       u = x, dv = eˣdx ⟹  [xeˣ]₀¹ − ∫₀¹ eˣdx = e − (e−1) = 1  */
function integrazionePartiDiff() {
  // variante con coefficiente:  ∫₀¹ ax·eˣ dx = a·1 = a
  const a = randInt(2, 7);
  const correct = `${a}`;
  const w1 = `${a}e`;               // non completa la sottrazione
  const w2 = `${a}(e − 2)`;         // errore nei conti
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola con integrazione per parti: ∫₀¹ ${a}x·eˣ dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 4 ── Classificare discontinuità di funzione a tratti */
function discontinuitaPieceDiff() {
  const a = randInt(1, 5);
  const k = randInt(1, 6);
  // f(x) = { x² per x < a;  x² + k per x ≥ a }
  // lim sx = a², lim dx = a² + k  ⟹  salto di ampiezza k
  const correct = `Discontinuità di salto (prima specie) con salto = ${k}`;
  const w1 = `Discontinuità eliminabile`;
  const w2 = `Discontinuità di seconda specie`;
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `f(x) = x² per x < ${a}, f(x) = x² + ${k} per x ≥ ${a}. Classifica la discontinuità in x = ${a}.`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 5 ── Massimo/minimo assoluto su intervallo chiuso */
function maxMinAssolutoDiff() {
  // f(x) = −x² + bx  su [0, b].  f'(x) = −2x + b = 0 ⟹ x = b/2
  // f(b/2) = −b²/4 + b²/2 = b²/4
  const b = pick([4, 6, 8, 10]);
  const bHalf = b / 2;
  const maxVal = (b * b) / 4;
  const correct = `Massimo assoluto = ${maxVal} in x = ${bHalf}`;
  const w1 = `Massimo assoluto = ${maxVal} in x = ${b}`;       // estremo sbagliato
  const w2 = `Massimo assoluto = ${b * b / 2} in x = ${bHalf}`;  // errore nel calcolo
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Trova il massimo assoluto di f(x) = −x² + ${b}x nell'intervallo [0, ${b}]`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 6 ── Lagrange MVT applicato  f(x) = x³ su [0, a] → c = a/√3 */
function lagrangeAppDiff() {
  // f'(c) = (f(a)−f(0))/(a−0) = a³/a = a² → 3c² = a² → c = a/√3 = a√3/3
  const a = randInt(2, 6);
  const a2 = a * a;
  const correct = `c = ${a}√3/3`;
  const w1 = `c = ${a}/3`;               // semplificazione sbagliata
  const w2 = `c = ${a}√3`;               // dimentica /3
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `f(x) = x³ nell'intervallo [0, ${a}]. Trova il punto c del teorema di Lagrange (c > 0).`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 7 ── Limite forma 0/0 con razionalizzazione o L'Hôpital
       lim(x→0) (1−cos(ax))/x² = a²/2  */
function limCosAvanzDiff() {
  const a = randInt(2, 8);
  const a2 = a * a;
  const correct = frac(a2, 2);
  const w1 = `${a2}`;                // dimentica /2
  const w2 = frac(a, 2);             // non eleva al quadrato
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: lim(x→0) (1 − cos(${a}x)) / x²`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 8 ── Ottimizzazione continua – area massima rettangolo con perimetro fissato */
function ottimizzazioneDiff() {
  const P = pick([20, 24, 28, 32, 36, 40]);
  // perimetro 2(x+y) = P ⟹ y = P/2 − x.  A = x(P/2 − x) max per x = P/4
  // A_max = (P/4)² = P²/16
  const Amax = (P * P) / 16;
  const side = P / 4;
  const correct = `Area massima = ${Amax} (lato = ${side})`;
  const w1 = `Area massima = ${P * P / 8} (lato = ${P / 2})`;    // errore
  const w2 = `Area massima = ${P * P / 4} (lato = ${P / 4})`;    // (P/2)² anziché (P/4)²
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Un rettangolo ha perimetro ${P}. Qual è l'area massima possibile?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 9 ── Combinatoria avanzata – distribuzioni/permutazioni con ripetizione */
function combinatoricaAvanzDiff() {
  // Quante parole di n lettere con un alfabeto di k lettere? k^n
  const k = randInt(3, 6);
  const n = randInt(3, 5);
  const correct = `${Math.pow(k, n)}`;
  const w1 = `${factorial(k) / factorial(k - n)}`;    // disposizioni semplici
  const w2 = `${k * n}`;
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Quante sequenze di ${n} elementi si possono formare da un insieme di ${k} elementi, con ripetizione?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 10 ── Dimostrazione per assurdo – trovare l'errore */
function assurdoDiff() {
  const scenarios = [
    {
      q: 'Un ragionamento afferma: "Supponiamo che √2 sia razionale, cioè √2 = p/q con p,q interi coprimi. Allora 2q² = p², dunque p è pari. Posto p = 2k, si ha 2q² = 4k², ossia q² = 2k², dunque anche q è pari. Ma p e q non possono essere entrambi pari se sono coprimi." Qual è la conclusione corretta?',
      c: '√2 è irrazionale (l\'ipotesi di razionalità porta a contraddizione)',
      w1: '√2 è razionale perché si può scrivere come 1.41...',
      w2: 'Il ragionamento è sbagliato perché p potrebbe essere dispari'
    },
    {
      q: 'Un ragionamento "dimostra" che 1 = 2: sia a = b. Allora a² = ab, a² − b² = ab − b², (a+b)(a−b) = b(a−b), a+b = b, 2b = b, 2 = 1. Dov\'è l\'errore?',
      c: 'Si divide per (a − b) = 0, operazione non lecita',
      w1: 'L\'errore è nel passaggio a² = ab',
      w2: 'L\'errore è nell\'ipotesi a = b che è impossibile'
    },
    {
      q: 'Un ragionamento per assurdo vuole dimostrare che non esiste il più grande numero primo. Suppone che p₁, p₂, …, pₙ siano tutti i primi. Forma N = p₁·p₂·…·pₙ + 1. Perché si ottiene contraddizione?',
      c: 'N non è divisibile per nessun pᵢ, quindi ha un fattore primo non nella lista',
      w1: 'N è necessariamente primo, e manca dalla lista',
      w2: 'N è troppo grande per essere fattorizzato'
    },
    {
      q: 'Si vuole dimostrare per assurdo che log₂(3) è irrazionale. Si suppone log₂(3) = p/q. Ciò implica 2^(p/q) = 3, ossia 2^p = 3^q. Perché è una contraddizione?',
      c: 'Una potenza di 2 è sempre pari, una potenza di 3 è sempre dispari: non possono essere uguali',
      w1: 'Perché p/q non è un intero',
      w2: 'Perché 2^p cresce più velocemente di 3^q'
    }
  ];
  const s = pick(scenarios);
  const options = [s.c, s.w1, s.w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: s.q,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 11 ── Punto di flesso */
function flessoDiff() {
  const a = randInt(2, 6);
  const b = randInt(2, 9);
  // f(x) = ax³ − bx  → f''(x) = 6ax  → flesso in x = 0
  const correct = 'x = 0';
  const w1 = `x = ${frac(b, a)}`;          // confonde con punto critico
  const w2 = `x = ${frac(b, 3 * a)}`;      // usa f'=0 per sbaglio
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Trova il punto di flesso di f(x) = ${a}x³ − ${b}x`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 12 ── Area fra due curve */
function areaCurveDiff() {
  // Area fra y = x² e y = ax su [0, a]
  // ∫₀ᵃ (ax − x²) dx = [ax²/2 − x³/3]₀ᵃ = a³/2 − a³/3 = a³/6
  const a = randInt(2, 6);
  const a3 = a * a * a;
  const correct = frac(a3, 6);
  const w1 = frac(a3, 3);           // dimentica la sottrazione
  const w2 = frac(a3, 2);           // usa solo il primo integrale
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola l'area compresa fra y = x² e y = ${a}x nell'intervallo [0, ${a}]`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 13 ── Integrale trigonometrico  ∫ sin(ax) dx = −cos(ax)/a + C */
function integraleTrigDiff() {
  const a = randInt(2, 9);
  const correct = `−cos(${a}x)/${a} + C`;
  const w1 = `cos(${a}x)/${a} + C`;          // segno sbagliato
  const w2 = `−cos(${a}x) + C`;               // dimentica /a
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola: ∫ sin(${a}x) dx`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 14 ── Studio segno della derivata – intervalli crescenza */
function studioDerivataCresc() {
  // f(x) = x³ − 3ax  →  f'(x) = 3x² − 3a = 3(x² − a).
  // f'(x) > 0 per x < −√a oppure x > √a  (crescente)
  const a = pick([1, 4, 9]);           // radici intere
  const sqrtA = Math.round(Math.sqrt(a));
  const correct = `Crescente per x < −${sqrtA} oppure x > ${sqrtA}`;
  const w1 = `Crescente per −${sqrtA} < x < ${sqrtA}`;    // invertito
  const w2 = `Crescente per x > 0`;                         // parziale
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Dove è crescente f(x) = x³ − ${3 * a}x ?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 15 ── Derivata di e^(f(x)) composita avanzata */
function derivataExpCompDiff() {
  const a = randInt(2, 7);
  // d/dx[e^(ax²)] = 2ax·e^(ax²)
  const coeff = 2 * a;
  const correct = `${coeff}x·e^(${a}x²)`;
  const w1 = `e^(${a}x²)`;                     // dimentica catena
  const w2 = `${a}x·e^(${a}x²)`;               // dimentica il 2
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Calcola la derivata di f(x) = e^(${a}x²)`,
    options,
    correctIndex: options.indexOf(oc)
  };
}

/* 16 ── Probabilità condizionata avanzata (Bayes-like) */
function bayesDiff() {
  // Malattia: prevalenza p, test sensibilità s, specificità sp
  // Usiamo numeri semplici per avere risultati puliti
  // 100 persone, d malate, test veri positivi, falsi positivi
  const totalPop = 100;
  const malati = pick([5, 10, 20]);
  const sani = totalPop - malati;
  // Sensibilità: 100% (tutti i malati risultano positivi)
  const veriPos = malati;
  // Specificità: falsi positivi
  const falsiPos = pick([5, 10, 15]);
  if (falsiPos >= sani) {
    // fallback sicuro
    const correct2 = frac(malati, malati + 5);
    const w12 = frac(malati, totalPop);
    const w22 = frac(5, totalPop);
    const options = [correct2, w12, w22];
    const oc = options[0];
    shuffleArray(options);
    return {
      question: `Su ${totalPop} persone, ${malati} sono malate. Un test rileva tutti i malati ma dà 5 falsi positivi sui sani. Se il test è positivo, qual è la probabilità di essere malato?`,
      options,
      correctIndex: options.indexOf(oc)
    };
  }
  const totPositivi = veriPos + falsiPos;
  const correct = frac(veriPos, totPositivi);
  const w1 = frac(malati, totalPop);           // prevalenza grezza
  const w2 = frac(veriPos, totalPop);           // confonde base
  const options = [correct, w1, w2];
  const oc = options[0];
  shuffleArray(options);
  return {
    question: `Su ${totalPop} persone, ${malati} sono malate. Un test rileva tutti i malati ma dà ${falsiPos} falsi positivi sui sani. Se il test è positivo, qual è la probabilità di essere malato?`,
    options,
    correctIndex: options.indexOf(oc)
  };
}


// ============================================================
//  EXPORT
// ============================================================

const generators_5 = {
  5: {
    facile: [
      limRazionaleFacile,
      derivataPotenzaFacile,
      integralePotenzaFacile,
      dominioLnFacile,
      dominioRadiceFacile,
      derivataTrigFacile,
      derivataExpFacile,
      integraleDefinitoFacile,
      discontinuitaFacile,
      intersezioneYFacile,
      permutazioniFacile,
      probabilitaFacile,
      derivataSommaFacile,
      segnoFunzioneFacile
    ],
    medio: [
      limNotevoleMedio,
      derivataProdottoMedio,
      integraleLogMedio,
      asintotoOrizzMedio,
      rolleMedio,
      derivataQuozienteMedio,
      intDefQuadMedio,
      chainRuleMedio,
      probabilitaCondMedio,
      lagrangeMedio,
      combinazioniMedio,
      concavitaMedio,
      limTrigMedio,
      derivataLnMedio
    ],
    difficile: [
      limHopitalDiff,
      derivataCompDiff,
      integrazionePartiDiff,
      discontinuitaPieceDiff,
      maxMinAssolutoDiff,
      lagrangeAppDiff,
      limCosAvanzDiff,
      ottimizzazioneDiff,
      combinatoricaAvanzDiff,
      assurdoDiff,
      flessoDiff,
      areaCurveDiff,
      integraleTrigDiff,
      studioDerivataCresc,
      derivataExpCompDiff,
      bayesDiff
    ]
  }
};
