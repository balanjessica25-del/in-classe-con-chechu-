// ============================================================
//  In Classe con Chechu – generators_3_4.js
//  Generators for CLASSE 3 & CLASSE 4 (Liceo Scientifico)
// ============================================================

/* ---------- Fisher-Yates shuffle ---------- */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- Helpers ---------- */
function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}
function randNonZero(a, b) {
  let v;
  do { v = randInt(a, b); } while (v === 0);
  return v;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(Math.abs(n), d);
  n /= g; d /= g;
  return d === 1 ? `${n}` : `${n}/${d}`;
}
function formatSign(v) {
  return v >= 0 ? `+ ${v}` : `- ${Math.abs(v)}`;
}
function formatTerm(coeff, variable) {
  if (coeff === 0) return '';
  const sign = coeff > 0 ? '+' : '-';
  const abs = Math.abs(coeff);
  const c = abs === 1 ? '' : `${abs}`;
  return ` ${sign} ${c}${variable}`;
}

function buildResult(question, correct, wrong1, wrong2) {
  const options = [correct, wrong1, wrong2];
  const orig = options[0];
  shuffleArray(options);
  return { question, options, correctIndex: options.indexOf(orig) };
}

// ============================================================
//  CLASSE 3 — FACILE
// ============================================================
const c3_facile = [

  // 1 — Rette: pendenza tra due punti
  function () {
    const x1 = randInt(-8, 8), y1 = randInt(-8, 8);
    let x2; do { x2 = randInt(-8, 8); } while (x2 === x1);
    const y2 = randInt(-8, 8);
    const num = y2 - y1, den = x2 - x1;
    const correct = frac(num, den);
    const w1 = frac(num + randNonZero(-3, 3), den);
    let w2 = frac(den, num !== 0 ? num : 1); // reciproco
    if (w2 === correct) w2 = frac(num - 2, den);
    return buildResult(
      `Qual è la pendenza della retta passante per A(${x1}, ${y1}) e B(${x2}, ${y2})?`,
      correct, w1, w2
    );
  },

  // 2 — Rette: equazione y = mx + q → trovare q
  function () {
    const m = randNonZero(-6, 6), q = randInt(-10, 10);
    const correct = `${q}`;
    const w1 = `${q + randNonZero(-4, 4)}`;
    const w2 = `${-q}`;
    return buildResult(
      `Data la retta y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${formatSign(q)}, qual è l'intercetta q?`,
      correct, w1, w2
    );
  },

  // 3 — Rette: rette parallele (stessa pendenza)
  function () {
    const m = randNonZero(-7, 7);
    const q1 = randInt(-10, 10);
    let q2; do { q2 = randInt(-10, 10); } while (q2 === q1);
    const correct = `${m}`;
    const w1 = `${-m}`;
    const w2 = `${m + randNonZero(-3, 3)}`;
    return buildResult(
      `La retta y = ${m}x ${formatSign(q1)} è parallela a y = mx ${formatSign(q2)}. Quanto vale m?`,
      correct, w1, w2
    );
  },

  // 4 — Rette: rette perpendicolari
  function () {
    const a = randNonZero(-6, 6);
    const b = randNonZero(-6, 6);
    // pendenza data = a/b, perpendicolare = -b/a
    const correct = frac(-b, a);
    const w1 = frac(b, a);
    const w2 = frac(a, b);
    return buildResult(
      `Una retta ha pendenza ${frac(a, b)}. Qual è la pendenza della retta perpendicolare?`,
      correct, w1, w2
    );
  },

  // 5 — Circonferenza: centro dall'equazione canonica
  function () {
    const h = randInt(-8, 8), k = randInt(-8, 8);
    const r = randInt(1, 7);
    const correct = `(${h}, ${k})`;
    const w1 = `(${-h}, ${-k})`;
    const w2 = `(${k}, ${h})`;
    return buildResult(
      `Qual è il centro della circonferenza (x ${formatSign(-h)})² + (y ${formatSign(-k)})² = ${r * r}?`,
      correct, w1, w2
    );
  },

  // 6 — Circonferenza: raggio dall'equazione canonica
  function () {
    const h = randInt(-5, 5), k = randInt(-5, 5);
    const r = randInt(1, 9);
    const correct = `${r}`;
    const w1 = `${r * r}`;
    const w2 = `${r + randNonZero(1, 3)}`;
    return buildResult(
      `Qual è il raggio della circonferenza (x ${formatSign(-h)})² + (y ${formatSign(-k)})² = ${r * r}?`,
      correct, w1, w2
    );
  },

  // 7 — Parabola: vertice da y = a(x-h)² + k
  function () {
    const h = randInt(-6, 6), k = randInt(-6, 6);
    const a = randNonZero(-4, 4);
    const correct = `(${h}, ${k})`;
    const w1 = `(${-h}, ${k})`;
    const w2 = `(${h}, ${-k})`;
    return buildResult(
      `Qual è il vertice della parabola y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${formatSign(-h)})² ${formatSign(k)}?`,
      correct, w1, w2
    );
  },

  // 8 — Parabola: asse di simmetria da y = ax² + bx + c
  function () {
    const a = randNonZero(-3, 3);
    const b = 2 * a * randInt(-5, 5); // garantisce -b/2a intero
    const c = randInt(-8, 8);
    const xv = -b / (2 * a);
    const correct = `x = ${xv}`;
    const w1 = `x = ${-xv}`;
    const w2 = `x = ${xv + randNonZero(-2, 2)}`;
    return buildResult(
      `Qual è l'asse di simmetria della parabola y = ${a}x² ${formatSign(b)}x ${formatSign(c)}?`,
      correct, w1, w2
    );
  },

  // 9 — Ellisse: semi-assi
  function () {
    const a2 = pick([4, 9, 16, 25, 36, 49]);
    let b2; do { b2 = pick([4, 9, 16, 25, 36, 49]); } while (b2 === a2);
    const a = Math.sqrt(a2), b = Math.sqrt(b2);
    const correct = `a = ${Math.max(a, b)}, b = ${Math.min(a, b)}`;
    const w1 = `a = ${a2}, b = ${b2}`;
    const w2 = `a = ${Math.min(a, b)}, b = ${Math.max(a, b)}`;
    return buildResult(
      `Quali sono i semi-assi dell'ellisse x²/${a2} + y²/${b2} = 1?`,
      correct, w1, w2
    );
  },

  // 10 — Iperbole: vertici
  function () {
    const a2 = pick([4, 9, 16, 25]);
    const b2 = pick([4, 9, 16, 25]);
    const a = Math.sqrt(a2);
    const correct = `(±${a}, 0)`;
    const w1 = `(0, ±${a})`;
    const w2 = `(±${a2}, 0)`;
    return buildResult(
      `Quali sono i vertici dell'iperbole x²/${a2} - y²/${b2} = 1?`,
      correct, w1, w2
    );
  },

  // 11 — Funzioni: dominio di una frazione
  function () {
    const c = randNonZero(-9, 9);
    const correct = `x ≠ ${c}`;
    const w1 = `x ≠ ${-c}`;
    const w2 = `Tutti i reali`;
    return buildResult(
      `Qual è il dominio di f(x) = 1/(x ${formatSign(-c)})?`,
      correct, w1, w2
    );
  },

  // 12 — Giochi di Archimede: diagonali di un poligono
  function () {
    const n = randInt(5, 12);
    const d = n * (n - 3) / 2;
    const correct = `${d}`;
    const w1 = `${n * (n - 1) / 2}`;
    const w2 = `${d + randNonZero(-3, 3)}`;
    return buildResult(
      `Quante diagonali ha un poligono convesso di ${n} lati?`,
      correct, w1, w2
    );
  },

  // 13 — Giochi di Archimede: strette di mano
  function () {
    const n = randInt(5, 15);
    const h = n * (n - 1) / 2;
    const correct = `${h}`;
    const w1 = `${n * n}`;
    const w2 = `${h + n}`;
    return buildResult(
      `A una festa ci sono ${n} persone. Ognuno stringe la mano a tutti gli altri. Quante strette di mano in totale?`,
      correct, w1, w2
    );
  },

  // 14 — Giochi di Archimede: principio dei cassetti (semplice)
  function () {
    const colors = randInt(3, 6);
    const need = colors + 1;
    const correct = `${need}`;
    const w1 = `${colors}`;
    const w2 = `${2 * colors}`;
    return buildResult(
      `Un cassetto contiene calzini di ${colors} colori diversi. Quanti calzini devi estrarre al buio per essere sicuro di averne almeno 2 dello stesso colore?`,
      correct, w1, w2
    );
  },
];

// ============================================================
//  CLASSE 3 — MEDIO
// ============================================================
const c3_medio = [

  // 1 — Rette: distanza tra due punti
  function () {
    const x1 = randInt(-7, 7), y1 = randInt(-7, 7);
    const x2 = randInt(-7, 7), y2 = randInt(-7, 7);
    const d2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    const sq = Math.sqrt(d2);
    const isInt = Number.isInteger(sq);
    const correct = isInt ? `${sq}` : `√${d2}`;
    const w1 = isInt ? `${sq + 1}` : `√${d2 + randNonZero(1, 5)}`;
    const w2 = `${Math.abs(x2 - x1) + Math.abs(y2 - y1)}`;
    return buildResult(
      `Qual è la distanza tra A(${x1}, ${y1}) e B(${x2}, ${y2})?`,
      correct, w1, w2
    );
  },

  // 2 — Rette: punto medio
  function () {
    const x1 = randInt(-8, 8) * 2, y1 = randInt(-8, 8) * 2; // pari per avere interi
    const x2 = randInt(-8, 8) * 2, y2 = randInt(-8, 8) * 2;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const correct = `(${mx}, ${my})`;
    const w1 = `(${(x1 - x2) / 2}, ${(y1 - y2) / 2})`;
    const w2 = `(${mx + randNonZero(-2, 2)}, ${my})`;
    return buildResult(
      `Qual è il punto medio del segmento con estremi A(${x1}, ${y1}) e B(${x2}, ${y2})?`,
      correct, w1, w2
    );
  },

  // 3 — Circonferenza: dall'equazione generale x²+y²+Dx+Ey+F=0 trovare centro
  function () {
    const h = randInt(-6, 6), k = randInt(-6, 6);
    const r = randInt(2, 5);
    const D = -2 * h, E = -2 * k, F = h * h + k * k - r * r;
    const correct = `(${h}, ${k})`;
    const w1 = `(${-h}, ${-k})`;
    const w2 = `(${D / 2}, ${E / 2})`; // errore di segno
    if (w2 === correct) {
      return buildResult(
        `Data la circonferenza x² + y² ${formatSign(D)}x ${formatSign(E)}y ${formatSign(F)} = 0, qual è il centro?`,
        correct, w1, `(${h + 1}, ${k - 1})`
      );
    }
    return buildResult(
      `Data la circonferenza x² + y² ${formatSign(D)}x ${formatSign(E)}y ${formatSign(F)} = 0, qual è il centro?`,
      correct, w1, w2
    );
  },

  // 4 — Parabola: coordinate del fuoco y = ax² + bx + c
  function () {
    const a = pick([-2, -1, 1, 2]);
    const hInt = randInt(-4, 4);
    const b = -2 * a * hInt;
    const k = randInt(-5, 5);
    const c = a * hInt * hInt + k;
    const fy = k + 1 / (4 * a);
    const correct = `(${hInt}, ${frac(4 * a * k + 1, 4 * a)})`;
    const w1 = `(${hInt}, ${k})`;
    const w2 = `(${hInt}, ${frac(4 * a * k - 1, 4 * a)})`;
    return buildResult(
      `Qual è il fuoco della parabola y = ${a}x² ${formatSign(b)}x ${formatSign(c)}?`,
      correct, w1, w2
    );
  },

  // 5 — Ellisse: fuochi
  function () {
    const a2 = pick([25, 36, 49]);
    const b2 = pick([4, 9, 16]);
    if (a2 <= b2) return c3_medio[5](); // riprova
    const c2 = a2 - b2;
    const cVal = Math.sqrt(c2);
    const isInt = Number.isInteger(cVal);
    const correct = isInt ? `(±${cVal}, 0)` : `(±√${c2}, 0)`;
    const w1 = isInt ? `(0, ±${cVal})` : `(0, ±√${c2})`;
    const w2 = `(±√${a2 + b2}, 0)`;
    return buildResult(
      `Quali sono i fuochi dell'ellisse x²/${a2} + y²/${b2} = 1?`,
      correct, w1, w2
    );
  },

  // 6 — Iperbole: asintoti
  function () {
    const a = pick([2, 3, 4, 5]);
    const b = pick([2, 3, 4, 5]);
    const correct = `y = ±${frac(b, a)}x`;
    const w1 = `y = ±${frac(a, b)}x`;
    const w2 = `y = ±${a * b}x`;
    return buildResult(
      `Quali sono gli asintoti dell'iperbole x²/${a * a} - y²/${b * b} = 1?`,
      correct, w1, w2
    );
  },

  // 7 — Toniche: classificazione dall'equazione
  function () {
    const type = pick(['ellisse', 'iperbole', 'parabola', 'circonferenza']);
    let q, correct;
    if (type === 'ellisse') {
      const a2 = pick([9, 16, 25]), b2 = pick([4, 9, 16]);
      q = `x²/${a2} + y²/${b2 !== a2 ? b2 : b2 + 1} = 1`;
      correct = 'Ellisse';
    } else if (type === 'iperbole') {
      const a2 = pick([4, 9, 16]), b2 = pick([4, 9, 25]);
      q = `x²/${a2} - y²/${b2} = 1`;
      correct = 'Iperbole';
    } else if (type === 'parabola') {
      const a = randNonZero(-3, 3), b = randInt(-5, 5), c = randInt(-5, 5);
      q = `y = ${a}x² ${formatSign(b)}x ${formatSign(c)}`;
      correct = 'Parabola';
    } else {
      const r = randInt(1, 7);
      q = `x² + y² = ${r * r}`;
      correct = 'Circonferenza';
    }
    const others = ['Ellisse', 'Iperbole', 'Parabola', 'Circonferenza'].filter(t => t !== correct);
    shuffleArray(others);
    return buildResult(
      `Che tipo di tonica rappresenta l'equazione ${q}?`,
      correct, others[0], others[1]
    );
  },

  // 8 — Funzioni: dominio con radice quadrata
  function () {
    const c = randNonZero(-9, 9);
    const correct = c > 0 ? `x ≥ ${-c}` : `x ≥ ${-c}`;
    const w1 = `x > ${-c}`;
    const w2 = `x ≤ ${-c}`;
    return buildResult(
      `Qual è il dominio di f(x) = √(x ${formatSign(c)})?`,
      correct, w1, w2
    );
  },

  // 9 — Funzioni: dominio con logaritmo
  function () {
    const c = randNonZero(-8, 8);
    const correct = `x > ${-c}`;
    const w1 = `x ≥ ${-c}`;
    const w2 = `x > ${c}`;
    return buildResult(
      `Qual è il dominio di f(x) = ln(x ${formatSign(c)})?`,
      correct, w1, w2
    );
  },

  // 10 — Sequenze ricorsive (Fibonacci-like)
  function () {
    const a0 = randInt(1, 5), a1 = randInt(1, 5);
    const seq = [a0, a1];
    for (let i = 2; i <= 6; i++) seq.push(seq[i - 1] + seq[i - 2]);
    const n = randInt(4, 6);
    const correct = `${seq[n]}`;
    const w1 = `${seq[n] + randNonZero(-3, 3)}`;
    const w2 = `${seq[n - 1] + seq[n - 2] + 1}`;
    return buildResult(
      `Data la sequenza definita da a₀=${a0}, a₁=${a1}, aₙ = aₙ₋₁ + aₙ₋₂, quanto vale a${n}?`,
      correct, w1, w2
    );
  },

  // 11 — Conteggio: anagrammi parola con lettere distinte
  function () {
    const n = randInt(3, 6);
    let fact = 1; for (let i = 2; i <= n; i++) fact *= i;
    const correct = `${fact}`;
    const w1 = `${fact + n}`;
    const w2 = `${Math.pow(n, 2)}`;
    return buildResult(
      `Quanti anagrammi (anche senza senso) si possono formare con ${n} lettere tutte distinte?`,
      correct, w1, w2
    );
  },

  // 12 — Pigeonhole medio
  function () {
    const pairs = randInt(4, 8);
    const need = pairs + 1;
    const correct = `${need}`;
    const w1 = `${pairs}`;
    const w2 = `${2 * pairs}`;
    return buildResult(
      `In un cassetto ci sono ${pairs} paia di guanti di colori diversi (${pairs * 2} guanti totali). Quanti guanti devi estrarre al buio per essere sicuro di avere almeno un paio dello stesso colore?`,
      correct, w1, w2
    );
  },
];

// ============================================================
//  CLASSE 3 — DIFFICILE
// ============================================================
const c3_difficile = [

  // 1 — Rette: distanza punto-retta
  function () {
    const a = randNonZero(-5, 5), b = randNonZero(-5, 5), c = randInt(-10, 10);
    const px = randInt(-6, 6), py = randInt(-6, 6);
    const num = Math.abs(a * px + b * py + c);
    const den2 = a * a + b * b;
    const sq = Math.sqrt(den2);
    const isInt = Number.isInteger(sq);
    const correct = isInt ? frac(num, sq) : `${num}/√${den2}`;
    const w1 = isInt ? frac(num + a, sq) : `${num + 1}/√${den2}`;
    const w2 = isInt ? frac(num, sq + 1) : `${num}/√${den2 + 1}`;
    return buildResult(
      `Qual è la distanza del punto P(${px}, ${py}) dalla retta ${a}x ${formatSign(b)}y ${formatSign(c)} = 0?`,
      correct, w1, w2
    );
  },

  // 2 — Rette: fascio di rette per un punto
  function () {
    const x0 = randInt(-5, 5), y0 = randInt(-5, 5);
    const m = randNonZero(-6, 6);
    const q = y0 - m * x0;
    const correct = `y = ${m}x ${formatSign(q)}`;
    const w1 = `y = ${m}x ${formatSign(-q)}`;
    const w2 = `y = ${-m}x ${formatSign(q)}`;
    return buildResult(
      `Qual è l'equazione della retta con pendenza ${m} passante per (${x0}, ${y0})?`,
      correct, w1, w2
    );
  },

  // 3 — Circonferenza: retta tangente
  function () {
    const r = pick([3, 4, 5]);
    // tangente verticale x = r o x = -r
    const sign = pick([1, -1]);
    const correct = `x = ${sign * r}`;
    const w1 = `x = ${-sign * r}`;
    const w2 = `y = ${sign * r}`;
    return buildResult(
      `Quale di queste è una retta tangente alla circonferenza x² + y² = ${r * r} nel punto (${sign * r}, 0)?`,
      correct, w1, w2
    );
  },

  // 4 — Parabola: direttrice
  function () {
    const a = pick([-2, -1, 1, 2, 3, -3]);
    const h = randInt(-4, 4), k = randInt(-4, 4);
    // direttrice: y = k - 1/(4a)
    const dirNum = 4 * a * k - 1;
    const dirDen = 4 * a;
    const correct = `y = ${frac(dirNum, dirDen)}`;
    const w1 = `y = ${frac(dirNum + 2, dirDen)}`;
    const w2 = `y = ${frac(-dirNum, dirDen)}`;
    return buildResult(
      `Qual è la direttrice della parabola y = ${a}(x ${formatSign(-h)})² ${formatSign(k)}?`,
      correct, w1, w2
    );
  },

  // 5 — Ellisse: eccentricità
  function () {
    const a2 = pick([25, 36, 49, 100]);
    const b2 = pick([9, 16, 4]);
    if (a2 <= b2) return c3_difficile[4]();
    const c2 = a2 - b2;
    const a = Math.sqrt(a2);
    const cVal = Math.sqrt(c2);
    const eNum = cVal, eDen = a;
    // semplifichiamo come stringa
    const isNice = Number.isInteger(cVal);
    const correct = isNice ? frac(Math.round(cVal), Math.round(a)) : `√${c2}/${Math.round(a)}`;
    const w1 = isNice ? frac(Math.round(cVal) + 1, Math.round(a)) : `√${c2 + 1}/${Math.round(a)}`;
    const w2 = isNice ? frac(Math.round(a), Math.round(cVal)) : `${Math.round(a)}/√${c2}`;
    return buildResult(
      `Qual è l'eccentricità dell'ellisse x²/${a2} + y²/${b2} = 1?`,
      correct, w1, w2
    );
  },

  // 6 — Iperbole: fuochi
  function () {
    const a2 = pick([9, 16, 25]);
    const b2 = pick([4, 9, 16]);
    const c2 = a2 + b2;
    const cVal = Math.sqrt(c2);
    const isInt = Number.isInteger(cVal);
    const correct = isInt ? `(±${cVal}, 0)` : `(±√${c2}, 0)`;
    const w1 = isInt ? `(±${cVal - 1}, 0)` : `(±√${a2 - b2 > 0 ? a2 - b2 : a2}, 0)`;
    const w2 = `(0, ±√${c2})`;
    return buildResult(
      `Quali sono i fuochi dell'iperbole x²/${a2} - y²/${b2} = 1?`,
      correct, w1, w2
    );
  },

  // 7 — Toniche: classificare Ax² + Bxy + Cy² + Dx + Ey + F = 0
  function () {
    const type = pick(['ellisse', 'iperbole', 'parabola']);
    let A, B, C, delta, question, correct;
    if (type === 'ellisse') {
      // B²-4AC < 0 e A,C stesso segno, A≠C
      A = pick([2, 3, 5]);
      C = pick([1, 4, 6]);
      if (A === C) C = A + 1;
      B = 0;
      correct = 'Ellisse';
    } else if (type === 'iperbole') {
      // B²-4AC > 0
      A = pick([1, 2, 3]);
      C = pick([-1, -2, -3]);
      B = 0;
      correct = 'Iperbole';
    } else {
      // B²-4AC = 0 → B=0, uno tra A,C è 0
      A = pick([1, 2, 3, -1, -2]);
      C = 0;
      B = 0;
      correct = 'Parabola';
    }
    const D = randInt(-5, 5), E = randInt(-5, 5), F = randInt(-8, 8);
    let eq = '';
    if (A !== 0) eq += `${A === 1 ? '' : A === -1 ? '-' : A}x²`;
    if (C !== 0) eq += ` ${C > 0 ? '+' : '-'} ${Math.abs(C) === 1 ? '' : Math.abs(C)}y²`;
    if (D !== 0) eq += ` ${formatSign(D)}x`;
    if (E !== 0) eq += ` ${formatSign(E)}y`;
    eq += ` ${formatSign(F)} = 0`;

    const others = ['Ellisse', 'Iperbole', 'Parabola', 'Circonferenza'].filter(t => t !== correct);
    shuffleArray(others);
    return buildResult(
      `Classifica la tonica: ${eq.trim()}`,
      correct, others[0], others[1]
    );
  },

  // 8 — Funzioni: dominio composito (radice di frazioni)
  function () {
    const a = randNonZero(1, 8);
    // √((x-a)/(x+a))  → numeratore e denominatore devono avere lo stesso segno, x ≠ -a
    const correct = `x ≤ -${a} oppure x ≥ ${a}`;
    const w1 = `x ≥ ${a}`;
    const w2 = `-${a} < x < ${a}`;
    return buildResult(
      `Qual è il dominio di f(x) = √((x - ${a}) / (x + ${a}))?`,
      correct, w1, w2
    );
  },

  // 9 — Intersezione retta-parabola
  function () {
    const a = pick([1, -1, 2, -2]);
    // y = ax², retta y = mx → ax² - mx = 0 → x(ax - m)=0 → x=0, x=m/a
    const m = randNonZero(-6, 6);
    const x2 = m / a;
    const isInt = Number.isInteger(x2);
    const x2Str = isInt ? `${x2}` : frac(m, a);
    const correct = `(0, 0) e (${x2Str}, ${isInt ? a * x2 * x2 : frac(m * m, a)})`;
    // semplifichiamo
    const correct2 = `x = 0 e x = ${x2Str}`;
    const w1 = `x = 0`;
    const w2 = `x = ${x2Str}`;
    return buildResult(
      `Le intersezioni tra y = ${a}x² e y = ${m}x corrispondono ai valori di x:`,
      correct2, w1, w2
    );
  },

  // 10 — Combinatoria avanzata: disposizioni
  function () {
    const n = randInt(5, 8), k = randInt(2, 3);
    let result = 1;
    for (let i = 0; i < k; i++) result *= (n - i);
    const correct = `${result}`;
    const w1 = `${result + n}`;
    // C(n,k)
    let comb = result;
    let fact = 1; for (let i = 2; i <= k; i++) fact *= i;
    comb = comb / fact;
    const w2 = `${comb}`;
    return buildResult(
      `Quante disposizioni semplici di ${n} elementi a ${k} a ${k} esistono? D(${n},${k}) = ?`,
      correct, w1, w2
    );
  },

  // 11 — Sequenze ricorsive avanzate
  function () {
    const a0 = randInt(1, 3), a1 = randInt(2, 5);
    const mult = pick([2, 3]);
    const seq = [a0, a1];
    for (let i = 2; i <= 6; i++) seq.push(mult * seq[i - 1] - seq[i - 2]);
    const n = randInt(4, 6);
    const correct = `${seq[n]}`;
    const w1 = `${seq[n] + randNonZero(-5, 5)}`;
    const w2 = `${seq[n - 1] * mult}`;
    return buildResult(
      `Data aₙ = ${mult}·aₙ₋₁ - aₙ₋₂ con a₀=${a0}, a₁=${a1}, quanto vale a${n}?`,
      correct, w1, w2
    );
  },

  // 12 — Principio dei cassetti avanzato
  function () {
    const types = randInt(4, 7);
    const want = randInt(3, 5);
    const need = types * (want - 1) + 1;
    const correct = `${need}`;
    const w1 = `${types * want}`;
    const w2 = `${need - 1}`;
    return buildResult(
      `Ci sono biglie di ${types} colori diversi. Quante biglie devi estrarre per essere sicuro di averne almeno ${want} dello stesso colore?`,
      correct, w1, w2
    );
  },

  // 13 — Intersezione retta-circonferenza
  function () {
    const r = pick([5, 10, 13]); // raggio con terne pitagoriche
    // distanza dal centro all'origine per la retta y = k
    const k = randInt(1, r - 1);
    const x2 = r * r - k * k;
    const sq = Math.sqrt(x2);
    const isInt = Number.isInteger(sq);
    const correct = `2 punti`;
    const w1 = `1 punto (tangente)`;
    const w2 = `0 punti`;
    return buildResult(
      `Quante intersezioni ha la retta y = ${k} con la circonferenza x² + y² = ${r * r}?`,
      correct, w1, w2
    );
  },
];

// ============================================================
//  CLASSE 4 — FACILE
// ============================================================
const c4_facile = [

  // 1 — Logaritmi: calcolo diretto
  function () {
    const base = pick([2, 3, 5, 10]);
    const exp = randInt(1, 5);
    const val = Math.pow(base, exp);
    const correct = `${exp}`;
    const w1 = `${exp + 1}`;
    const w2 = `${exp - 1 >= 0 ? exp - 1 : exp + 2}`;
    return buildResult(
      `Quanto vale log${base === 10 ? '' : '₍' + base + '₎'}(${val})?`,
      correct, w1, w2
    );
  },

  // 2 — Logaritmi: proprietà log(ab)
  function () {
    const base = pick([2, 3, 10]);
    const a = Math.pow(base, randInt(1, 3));
    const b = Math.pow(base, randInt(1, 3));
    const logA = Math.round(Math.log(a) / Math.log(base));
    const logB = Math.round(Math.log(b) / Math.log(base));
    const correct = `${logA + logB}`;
    const w1 = `${logA * logB}`;
    const w2 = `${logA + logB + 1}`;
    return buildResult(
      `Quanto vale log₍${base}₎(${a} · ${b})?`,
      correct, w1, w2
    );
  },

  // 3 — Esponenziali: equazione semplice
  function () {
    const base = pick([2, 3, 5, 7]);
    const exp = randInt(1, 6);
    const val = Math.pow(base, exp);
    const correct = `${exp}`;
    const w1 = `${exp + 1}`;
    const w2 = `${val}`;
    return buildResult(
      `Risolvi: ${base}ˣ = ${val}. Quanto vale x?`,
      correct, w1, w2
    );
  },

  // 4 — Trigonometria: seno angolo notevole
  function () {
    const angles = [
      { name: 'π/6', val: '1/2' },
      { name: 'π/4', val: '√2/2' },
      { name: 'π/3', val: '√3/2' },
      { name: 'π/2', val: '1' },
    ];
    const chosen = pick(angles);
    const others = angles.filter(a => a.val !== chosen.val);
    shuffleArray(others);
    return buildResult(
      `Quanto vale sin(${chosen.name})?`,
      chosen.val, others[0].val, others[1].val
    );
  },

  // 5 — Trigonometria: coseno angolo notevole
  function () {
    const angles = [
      { name: 'π/6', val: '√3/2' },
      { name: 'π/4', val: '√2/2' },
      { name: 'π/3', val: '1/2' },
      { name: 'π/2', val: '0' },
      { name: '0', val: '1' },
    ];
    const chosen = pick(angles);
    const others = angles.filter(a => a.val !== chosen.val);
    shuffleArray(others);
    return buildResult(
      `Quanto vale cos(${chosen.name})?`,
      chosen.val, others[0].val, others[1].val
    );
  },

  // 6 — Trigonometria: tangente angolo notevole
  function () {
    const angles = [
      { name: 'π/6', val: '√3/3' },
      { name: 'π/4', val: '1' },
      { name: 'π/3', val: '√3' },
      { name: '0', val: '0' },
    ];
    const chosen = pick(angles);
    const others = angles.filter(a => a.val !== chosen.val);
    shuffleArray(others);
    return buildResult(
      `Quanto vale tan(${chosen.name})?`,
      chosen.val, others[0].val, others[1].val
    );
  },

  // 7 — Successioni: termine n-esimo aritmetica
  function () {
    const a1 = randInt(-5, 10);
    const d = randNonZero(-4, 6);
    const n = randInt(5, 15);
    const an = a1 + (n - 1) * d;
    const correct = `${an}`;
    const w1 = `${an + d}`;
    const w2 = `${a1 + n * d}`;
    return buildResult(
      `Nella successione aritmetica con a₁ = ${a1} e ragione d = ${d}, quanto vale a${n}?`,
      correct, w1, w2
    );
  },

  // 8 — Successioni: termine n-esimo geometrica
  function () {
    const a1 = pick([1, 2, 3, 5]);
    const r = pick([2, 3, -2]);
    const n = randInt(3, 6);
    const an = a1 * Math.pow(r, n - 1);
    const correct = `${an}`;
    const w1 = `${a1 * Math.pow(r, n)}`;
    const w2 = `${an + a1}`;
    return buildResult(
      `Nella successione geometrica con a₁ = ${a1} e ragione q = ${r}, quanto vale a${n}?`,
      correct, w1, w2
    );
  },

  // 9 — Limiti: limite di un polinomio a un punto
  function () {
    const a = randNonZero(-3, 3), b = randInt(-5, 5), c = randInt(-5, 5);
    const x0 = randInt(-3, 3);
    const val = a * x0 * x0 + b * x0 + c;
    const correct = `${val}`;
    const w1 = `${val + randNonZero(-3, 3)}`;
    const w2 = `${a * x0 + b}`;
    return buildResult(
      `Quanto vale lim(x→${x0}) (${a}x² ${formatSign(b)}x ${formatSign(c)})?`,
      correct, w1, w2
    );
  },

  // 10 — Esponenziali: valore di espressione
  function () {
    const base = pick([2, 3, 5]);
    const e1 = randInt(1, 4), e2 = randInt(1, 3);
    const val = Math.pow(base, e1) * Math.pow(base, e2);
    const correct = `${base}^${e1 + e2} = ${val}`;
    const w1 = `${base}^${e1 * e2} = ${Math.pow(base, e1 * e2)}`;
    const w2 = `${base}^${e1 + e2} = ${val + base}`;
    return buildResult(
      `Semplifica: ${base}^${e1} · ${base}^${e2} = ?`,
      correct, w1, w2
    );
  },

  // 11 — Teoria dei numeri: divisibilità
  function () {
    const n = randInt(100, 500);
    const d = pick([3, 4, 6, 9]);
    const isDivisible = n % d === 0;
    const correct = isDivisible ? 'Sì' : 'No';
    const w1 = isDivisible ? 'No' : 'Sì';
    const w2 = 'Solo se n è pari';
    return buildResult(
      `Il numero ${n} è divisibile per ${d}?`,
      correct, w1, w2
    );
  },

  // 12 — Giochi: Eulerian path semplice
  function () {
    const oddVertices = pick([0, 2, 4]);
    let correct, desc;
    if (oddVertices === 0) {
      correct = 'Sì, esiste un circuito euleriano';
      desc = 'tutti i vertici hanno grado pari';
    } else if (oddVertices === 2) {
      correct = 'Sì, esiste un cammino euleriano (non circuito)';
      desc = 'esattamente 2 vertici hanno grado dispari';
    } else {
      correct = 'No, non esiste';
      desc = `${oddVertices} vertici hanno grado dispari`;
    }
    const others = [
      'Sì, esiste un circuito euleriano',
      'Sì, esiste un cammino euleriano (non circuito)',
      'No, non esiste'
    ].filter(x => x !== correct);
    return buildResult(
      `Un grafo connesso ha ${desc}. Esiste un cammino o circuito euleriano?`,
      correct, others[0], others[1]
    );
  },

  // 13 — Giochi: handshake lemma
  function () {
    const v = randInt(4, 8);
    const e = randInt(v, v * (v - 1) / 2);
    const sumDeg = 2 * e;
    const correct = `${sumDeg}`;
    const w1 = `${e}`;
    const w2 = `${v * e}`;
    return buildResult(
      `Un grafo ha ${v} vertici e ${e} archi. Qual è la somma di tutti i gradi? (Lemma della stretta di mano)`,
      correct, w1, w2
    );
  },
];

// ============================================================
//  CLASSE 4 — MEDIO
// ============================================================
const c4_medio = [

  // 1 — Logaritmi: equazione log
  function () {
    const base = pick([2, 3, 5, 10]);
    const n = randInt(1, 4);
    const val = Math.pow(base, n);
    const k = randNonZero(1, 5);
    // log_b(kx) = n → kx = b^n → x = b^n / k
    const correct = frac(val, k);
    const w1 = frac(val * k, 1);
    const w2 = frac(val, k + 1);
    return buildResult(
      `Risolvi: log₍${base}₎(${k}x) = ${n}. Quanto vale x?`,
      correct, w1, w2
    );
  },

  // 2 — Logaritmi: cambio di base
  function () {
    const a = pick([2, 3]); // base originale
    const b = pick([4, 8, 9, 27]); // argomento
    const logVal = Math.round(Math.log(b) / Math.log(a));
    const newBase = pick([10]);
    const correct = `log(${b}) / log(${a})`;
    const w1 = `log(${a}) / log(${b})`;
    const w2 = `${a} · log(${b})`;
    return buildResult(
      `Esprimi log₍${a}₎(${b}) usando logaritmi in base 10:`,
      correct, w1, w2
    );
  },

  // 3 — Esponenziali: equazione riconducibile
  function () {
    const base = pick([2, 3]);
    // b^(2x) - k·b^x + c = 0 → t²-kt+c=0 con t=b^x
    // Scegliamo soluzioni t1, t2 positive
    const t1 = Math.pow(base, randInt(1, 3));
    const t2 = Math.pow(base, randInt(1, 3));
    const k = t1 + t2, c = t1 * t2;
    const x1 = Math.round(Math.log(t1) / Math.log(base));
    const x2 = Math.round(Math.log(t2) / Math.log(base));
    const solSet = x1 === x2 ? `x = ${x1}` : `x = ${Math.min(x1, x2)} oppure x = ${Math.max(x1, x2)}`;
    const correct = solSet;
    const w1 = `x = ${x1 + 1}`;
    const w2 = `x = ${x1 * x2}`;
    return buildResult(
      `Risolvi: ${base}^(2x) - ${k}·${base}^x + ${c} = 0`,
      correct, w1, w2
    );
  },

  // 4 — Trigonometria: identità fondamentale
  function () {
    const vals = [
      { sin: '3/5', cos: '4/5' },
      { sin: '5/13', cos: '12/13' },
      { sin: '8/17', cos: '15/17' },
      { sin: '7/25', cos: '24/25' },
    ];
    const chosen = pick(vals);
    const askCos = pick([true, false]);
    if (askCos) {
      const correct = chosen.cos;
      const w1 = chosen.sin;
      const w2 = `1 - ${chosen.sin}`;
      return buildResult(
        `Se sin(α) = ${chosen.sin} e α è nel primo quadrante, quanto vale cos(α)?`,
        correct, w1, w2
      );
    } else {
      const correct = chosen.sin;
      const w1 = chosen.cos;
      const w2 = `1 - ${chosen.cos}`;
      return buildResult(
        `Se cos(α) = ${chosen.cos} e α è nel primo quadrante, quanto vale sin(α)?`,
        correct, w1, w2
      );
    }
  },

  // 5 — Trigonometria: equazione sin(x) = k
  function () {
    const k = pick(['1/2', '√2/2', '√3/2']);
    const solMap = {
      '1/2': 'x = π/6 + 2kπ oppure x = 5π/6 + 2kπ',
      '√2/2': 'x = π/4 + 2kπ oppure x = 3π/4 + 2kπ',
      '√3/2': 'x = π/3 + 2kπ oppure x = 2π/3 + 2kπ',
    };
    const wrongMap = {
      '1/2': ['x = π/3 + 2kπ', 'x = π/6 + kπ'],
      '√2/2': ['x = π/3 + 2kπ', 'x = π/4 + kπ'],
      '√3/2': ['x = π/4 + 2kπ', 'x = π/3 + kπ'],
    };
    return buildResult(
      `Risolvi: sin(x) = ${k}`,
      solMap[k], wrongMap[k][0], wrongMap[k][1]
    );
  },

  // 6 — Limiti: forma 0/0 fattorizzabile
  function () {
    const a = randNonZero(-5, 5);
    // (x²-a²)/(x-a) → x+a per x→a
    const val = 2 * a;
    const correct = `${val}`;
    const w1 = `0`;
    const w2 = `${a}`;
    return buildResult(
      `Calcola: lim(x→${a}) (x² - ${a * a}) / (x ${formatSign(-a)})`,
      correct, w1, w2
    );
  },

  // 7 — Limiti: limite notevole sin(x)/x
  function () {
    const k = randNonZero(1, 7);
    // lim x→0 sin(kx)/x = k
    const correct = `${k}`;
    const w1 = `1`;
    const w2 = `${k * k}`;
    return buildResult(
      `Calcola: lim(x→0) sin(${k}x) / x`,
      correct, w1, w2
    );
  },

  // 8 — Successioni: somma aritmetica
  function () {
    const a1 = randInt(1, 10);
    const d = randNonZero(1, 5);
    const n = randInt(5, 20);
    const an = a1 + (n - 1) * d;
    const S = n * (a1 + an) / 2;
    const correct = `${S}`;
    const w1 = `${n * a1 + d}`;
    const w2 = `${S + d}`;
    return buildResult(
      `Qual è la somma dei primi ${n} termini della successione aritmetica con a₁ = ${a1} e d = ${d}?`,
      correct, w1, w2
    );
  },

  // 9 — Serie geometrica: somma parziale
  function () {
    const a1 = pick([1, 2, 3, 5]);
    const r = pick([2, 3]);
    const n = randInt(3, 6);
    const S = a1 * (Math.pow(r, n) - 1) / (r - 1);
    const correct = `${S}`;
    const w1 = `${a1 * Math.pow(r, n)}`;
    const w2 = `${S + a1}`;
    return buildResult(
      `Qual è la somma dei primi ${n} termini della serie geometrica con a₁ = ${a1} e q = ${r}?`,
      correct, w1, w2
    );
  },

  // 10 — Funzioni inverse: arcsin
  function () {
    const vals = [
      { arg: '1/2', res: 'π/6' },
      { arg: '√2/2', res: 'π/4' },
      { arg: '√3/2', res: 'π/3' },
      { arg: '1', res: 'π/2' },
      { arg: '0', res: '0' },
    ];
    const chosen = pick(vals);
    const others = vals.filter(v => v.res !== chosen.res);
    shuffleArray(others);
    return buildResult(
      `Quanto vale arcsin(${chosen.arg})?`,
      chosen.res, others[0].res, others[1].res
    );
  },

  // 11 — Teoria dei numeri: MCD
  function () {
    const a = randInt(12, 100), b = randInt(12, 100);
    const g = gcd(a, b);
    const correct = `${g}`;
    const w1 = `${a * b / g}`; // mcm
    const w2 = `${g + randNonZero(-2, 2)}`;
    return buildResult(
      `Qual è il MCD di ${a} e ${b}?`,
      correct, w1, w2 === correct ? `${g * 2}` : w2
    );
  },

  // 12 — Aritmetica modulare base
  function () {
    const a = randInt(10, 99);
    const m = pick([3, 5, 7, 11]);
    const r = a % m;
    const correct = `${r}`;
    const w1 = `${(r + 1) % m}`;
    const w2 = `${m - r}`;
    return buildResult(
      `Quanto vale ${a} mod ${m}?`,
      correct, w1, w2 === correct ? `${r + 2}` : w2
    );
  },
];

// ============================================================
//  CLASSE 4 — DIFFICILE
// ============================================================
const c4_difficile = [

  // 1 — Logaritmi: disequazione
  function () {
    const base = pick([2, 3]);
    const n = randInt(2, 5);
    const val = Math.pow(base, n);
    // log_b(x) > n  → x > b^n
    const correct = `x > ${val}`;
    const w1 = `x < ${val}`;
    const w2 = `x > ${n}`;
    return buildResult(
      `Risolvi la disequazione: log₍${base}₎(x) > ${n}`,
      correct, w1, w2
    );
  },

  // 2 — Logaritmi: equazione con più log
  function () {
    const base = pick([2, 10]);
    // log(x) + log(x-k) = log(c) → x(x-k) = c → x²-kx-c = 0
    const x1 = randInt(3, 8);
    const kk = randInt(1, x1 - 1);
    const c = x1 * (x1 - kk);
    const correct = `x = ${x1}`;
    const w1 = `x = ${kk}`;
    const w2 = `x = ${c}`;
    const bLabel = base === 10 ? 'log' : `log₍${base}₎`;
    return buildResult(
      `Risolvi: ${bLabel}(x) + ${bLabel}(x - ${kk}) = ${bLabel}(${c})`,
      correct, w1, w2
    );
  },

  // 3 — Esponenziali: disequazione
  function () {
    const base = pick([2, 3, 5]);
    const n = randInt(2, 5);
    const val = Math.pow(base, n);
    // base^x ≤ val → x ≤ n (base > 1)
    const correct = `x ≤ ${n}`;
    const w1 = `x ≥ ${n}`;
    const w2 = `x ≤ ${val}`;
    return buildResult(
      `Risolvi la disequazione: ${base}ˣ ≤ ${val}`,
      correct, w1, w2
    );
  },

  // 4 — Trigonometria: equazione quadratica in sin
  function () {
    // 2sin²x - 3sinx + 1 = 0 → (2sinx-1)(sinx-1)=0 → sinx=1/2, sinx=1
    const correct = 'x = π/6 + 2kπ, x = 5π/6 + 2kπ, x = π/2 + 2kπ';
    const w1 = 'x = π/6 + 2kπ, x = 5π/6 + 2kπ';
    const w2 = 'x = π/3 + 2kπ, x = π/2 + 2kπ';
    return buildResult(
      `Risolvi: 2sin²(x) - 3sin(x) + 1 = 0`,
      correct, w1, w2
    );
  },

  // 5 — Trigonometria: formula di duplicazione
  function () {
    const formulas = [
      { q: 'sin(2α) = ?', a: '2sin(α)cos(α)', w1: 'sin²(α) + cos²(α)', w2: '2cos²(α) - 1' },
      { q: 'cos(2α) = ?', a: 'cos²(α) - sin²(α)', w1: '2sin(α)cos(α)', w2: 'sin²(α) + cos²(α)' },
      { q: 'cos(2α) = ? (in termini di solo coseno)', a: '2cos²(α) - 1', w1: '1 - 2cos²(α)', w2: 'cos²(α) + 1' },
      { q: 'tan(2α) = ?', a: '2tan(α) / (1 - tan²(α))', w1: 'tan²(α) / 2', w2: '2tan(α) / (1 + tan²(α))' },
    ];
    const chosen = pick(formulas);
    return buildResult(chosen.q, chosen.a, chosen.w1, chosen.w2);
  },

  // 6 — Limiti: forma ∞/∞ razionale
  function () {
    const a = randNonZero(-5, 5), b = randNonZero(-5, 5);
    // lim x→∞ (ax² + ...) / (bx² + ...) = a/b
    const c1 = randInt(-10, 10), c2 = randInt(-10, 10);
    const d1 = randInt(-10, 10), d2 = randInt(-10, 10);
    const correct = frac(a, b);
    const w1 = `∞`;
    const w2 = `0`;
    return buildResult(
      `Calcola: lim(x→∞) (${a}x² ${formatSign(c1)}x ${formatSign(c2)}) / (${b}x² ${formatSign(d1)}x ${formatSign(d2)})`,
      correct, w1, w2
    );
  },

  // 7 — Limiti: (1 + 1/n)^n
  function () {
    const correct = 'e';
    const w1 = '1';
    const w2 = '∞';
    return buildResult(
      `Quanto vale lim(n→∞) (1 + 1/n)ⁿ?`,
      correct, w1, w2
    );
  },

  // 8 — Limiti: forma 0/0 con radici
  function () {
    const a = randInt(1, 9);
    // lim x→a (√x - √a)/(x - a) = 1/(2√a)
    const correct = `1/(2√${a})`;
    const w1 = `1/√${a}`;
    const w2 = `√${a}/2`;
    return buildResult(
      `Calcola: lim(x→${a}) (√x - √${a}) / (x - ${a})`,
      correct, w1, w2
    );
  },

  // 9 — Serie geometrica: somma all'infinito
  function () {
    const a = pick([1, 2, 3, 4, 5, 6, 10]);
    const rDen = pick([2, 3, 4, 5]);
    // |r| < 1: r = 1/rDen, S = a / (1 - 1/rDen) = a·rDen/(rDen-1)
    const num = a * rDen;
    const den = rDen - 1;
    const correct = frac(num, den);
    const w1 = `∞`;
    const w2 = frac(a, rDen);
    return buildResult(
      `Qual è la somma della serie geometrica con a₁ = ${a} e ragione q = 1/${rDen}?  (Σ = a₁/(1-q))`,
      correct, w1, w2
    );
  },

  // 10 — Funzioni inverse: arctan
  function () {
    const vals = [
      { arg: '0', res: '0' },
      { arg: '1', res: 'π/4' },
      { arg: '√3', res: 'π/3' },
      { arg: '√3/3', res: 'π/6' },
    ];
    const chosen = pick(vals);
    const others = vals.filter(v => v.res !== chosen.res);
    shuffleArray(others);
    return buildResult(
      `Quanto vale arctan(${chosen.arg})?`,
      chosen.res, others[0].res, others[1].res
    );
  },

  // 11 — Teoria dei numeri: piccolo teorema di Fermat
  function () {
    const p = pick([5, 7, 11, 13]);
    const a = randInt(2, p - 1);
    // a^(p-1) ≡ 1 (mod p)
    const correct = `1`;
    const w1 = `${a}`;
    const w2 = `${p - 1}`;
    return buildResult(
      `Per il piccolo teorema di Fermat, quanto vale ${a}^${p - 1} mod ${p}?`,
      correct, w1, w2
    );
  },

  // 12 — Induzione: identificare il passo corretto
  function () {
    const formulas = [
      {
        q: 'Per dimostrare che 1+2+...+n = n(n+1)/2, nel passo induttivo si deve mostrare che:',
        a: 'Se vale per n=k, allora vale per n=k+1',
        w1: 'La formula vale per n=1',
        w2: 'Se vale per n=k, allora vale per n=2k',
      },
      {
        q: 'Nel principio di induzione, il "passo base" consiste in:',
        a: 'Verificare che la proprietà vale per il primo valore (es. n=1)',
        w1: 'Assumere che la proprietà valga per un generico n=k',
        w2: 'Dimostrare che vale per tutti gli n contemporaneamente',
      },
      {
        q: 'Nel passo induttivo, l\'ipotesi induttiva è:',
        a: 'Assumere che P(k) sia vera per un certo k',
        w1: 'Dimostrare che P(k+1) è vera senza ipotesi',
        w2: 'Verificare P(1) e P(2)',
      },
    ];
    const chosen = pick(formulas);
    return buildResult(chosen.q, chosen.a, chosen.w1, chosen.w2);
  },

  // 13 — Ottimizzazione discreta
  function () {
    // massimo prodotto con somma fissa
    const S = pick([10, 12, 15, 20]);
    // dividere in parti uguali il più vicino a e = 2.718...
    // Meglio: 2 numeri, massimo di x(S-x) → x=S/2
    const half = S / 2;
    const maxProd = half * half;
    const correct = `${maxProd}`;
    const w1 = `${S * S}`;
    const w2 = `${(half + 1) * (half - 1)}`;
    return buildResult(
      `Due numeri positivi hanno somma ${S}. Qual è il massimo valore del loro prodotto?`,
      correct, w1, w2
    );
  },

  // 14 — Grafi: formula di Eulero
  function () {
    const v = randInt(4, 10);
    const e = randInt(v, v * 2);
    const f = e - v + 2;
    const correct = `${f}`;
    const w1 = `${v - e + 1}`;
    const w2 = `${e - v}`;
    return buildResult(
      `Un grafo planare connesso ha ${v} vertici e ${e} archi. Quante facce ha secondo la formula di Eulero (V - E + F = 2)?`,
      correct, w1, w2
    );
  },
];

// ============================================================
//  EXPORT
// ============================================================
const generators_3_4 = {
  3: {
    facile: c3_facile,
    medio: c3_medio,
    difficile: c3_difficile,
  },
  4: {
    facile: c4_facile,
    medio: c4_medio,
    difficile: c4_difficile,
  },
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generators_3_4, shuffleArray };
}
