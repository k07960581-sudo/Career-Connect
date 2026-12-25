import { ICONS } from "./icons.js";
import { state, saveState } from "./state.js";

const APTITUDE_TESTS = [
  { id: "apt1", title: "Company Pattern — TCS NQT Style", cat: "Company Specific", level: "Hard", timeMin: 10, tags: ["Percentages", "Averages", "Logic"], questions: [
    { q: "If a number is increased by 20% and then decreased by 20%, what is the net change?", opts: ["0%", "4% decrease", "4% increase", "2% decrease"], ans: 1, exp: "Net % change = -20² / 100 = -4%." },
    { q: "Average of 5 consecutive numbers is 18. What is the largest number?", opts: ["19", "20", "21", "22"], ans: 1, exp: "Middle (3rd) number is 18, so numbers are 16,17,18,19,20." },
    { q: "Find the next term: 3, 9, 27, 81, ?", opts: ["162", "243", "216", "324"], ans: 1, exp: "Each term is multiplied by 3." },
    { q: "A train 120m long passes a pole in 6 seconds. Speed in km/hr?", opts: ["60", "72", "54", "64"], ans: 1, exp: "Speed = 20 m/s × 18/5 = 72 km/hr." },
    { q: "If 15 workers build a wall in 12 days, how many days will 20 workers take?", opts: ["8", "9", "10", "11"], ans: 1, exp: "15 × 12 = 20 × D ⇒ D = 9 days." },
    { q: "Simple interest on ₹5000 at 8% p.a. for 3 years is:", opts: ["₹1000", "₹1200", "₹1500", "₹800"], ans: 1, exp: "SI = (5000 × 8 × 3) / 100 = ₹1200." }
  ]},
  { id: "apt2", title: "Logical Reasoning — Series & Relations", cat: "Logical Reasoning", level: "Medium", timeMin: 8, tags: ["Number Series", "Coding-Decoding"], questions: [
    { q: "Pointing to a man, a woman says 'His mother is the only daughter of my mother.' How is the woman related to the man?", opts: ["Sister", "Mother", "Aunt", "Grandmother"], ans: 1, exp: "'Only daughter of my mother' is the woman herself." },
    { q: "If CAT is coded as 24, DOG is coded as 26, then BAT is coded as:", opts: ["23", "22", "24", "25"], ans: 0, exp: "B(2)+A(1)+T(20) = 23." },
    { q: "Complete: 2, 6, 12, 20, 30, ?", opts: ["40", "42", "44", "36"], ans: 1, exp: "Differences are 4,6,8,10,12 ⇒ 30+12 = 42." },
    { q: "Find the odd one out: 8, 27, 64, 100, 125", opts: ["8", "64", "100", "125"], ans: 2, exp: "All others are perfect cubes; 100 is a square." },
    { q: "Complete the series: A, C, F, J, O, ?", opts: ["T", "U", "V", "S"], ans: 1, exp: "Gaps increase +2, +3, +4, +5, +6 ⇒ O+6 = U." }
  ]},
  { id: "apt3", title: "Quantitative Aptitude — Time, Work & Speed", cat: "Quantitative Aptitude", level: "Medium", timeMin: 8, tags: ["Time & Work", "Speed & Distance"], questions: [
    { q: "A can do a work in 10 days and B in 15 days. Together they finish in:", opts: ["5 days", "6 days", "7.5 days", "8 days"], ans: 1, exp: "(10×15)/(10+15) = 150/25 = 6 days." },
    { q: "If speed becomes 3/4 of usual speed, a person is 20 min late. Usual time?", opts: ["40 min", "60 min", "80 min", "50 min"], ans: 1, exp: "Time becomes 4/3 of usual, so 1/3 T = 20 ⇒ T = 60 min." },
    { q: "Ratio of speeds of two cars is 2:3. Ratio of times for same distance:", opts: ["2:3", "3:2", "4:9", "9:4"], ans: 1, exp: "Time is inversely proportional to speed." },
    { q: "A pipe fills a tank in 6 hr, another empties it in 12 hr. Time to fill together:", opts: ["8 hr", "10 hr", "12 hr", "18 hr"], ans: 2, exp: "Net rate = 1/6 - 1/12 = 1/12 ⇒ 12 hours." }
  ]},
  { id: "apt4", title: "Technical Aptitude — DSA & Programming", cat: "Data Structures & Algorithms", level: "Medium", timeMin: 8, tags: ["Complexity", "Stacks", "Queues"], questions: [
    { q: "Which data structure works on LIFO principle?", opts: ["Queue", "Stack", "Linked List", "Heap"], ans: 1, exp: "Stack is Last-In First-Out (LIFO)." },
    { q: "Worst-case time complexity of Binary Search is:", opts: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], ans: 2, exp: "Each step halves the search space." },
    { q: "Inorder traversal of a BST gives elements in:", opts: ["Reverse order", "Sorted ascending order", "Random order", "Level order"], ans: 1, exp: "Left-Root-Right visits BST nodes in ascending order." },
    { q: "Which sorting algorithm has the best worst-case time complexity?", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Insertion Sort"], ans: 2, exp: "Merge Sort is always O(n log n)." }
  ]}
];

export function renderAptitude() {
  const container = document.getElementById("workspaceContent");
  if (state.activeQuiz) { renderQuizRunner(); return; }

  const taken = state.aptAttempts.length;
  const avg = taken ? Math.round(state.aptAttempts.reduce((s, a) => s + a.pct, 0) / taken) : 0;
  const best = taken ? `${Math.max(...state.aptAttempts.map(a => a.pct))}%` : "—";

  container.innerHTML = `
    <div class="eyebrow">APTITUDE PREPARATION</div>
    <h1 class="page-title">Timed practice tests and mock drills</h1>
    <p class="page-subtitle">Launch any test below for a timed session with question palette, instant scoring, and detailed explanations.</p>
    <div class="grid-3" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">TESTS TAKEN</div><strong style="font-size:26px">${taken}</strong></div>
      <div class="card"><div class="card-sub">AVERAGE ACCURACY</div><strong style="font-size:26px;color:var(--primary)">${avg}%</strong></div>
      <div class="card"><div class="card-sub">BEST SCORE</div><strong style="font-size:26px">${best}</strong></div>
    </div>
    <div class="grid-2" style="margin-bottom:22px">
      ${APTITUDE_TESTS.map(t => `
        <div class="card">
          <div class="card-title-row"><div class="icon-box">${ICONS.brain}</div><div><div class="card-title">${t.title}</div><div class="card-sub">${t.cat}</div></div></div>
          <div class="tags"><span class="tag tag-purple">${t.level}</span><span class="tag tag-blue">${t.timeMin} min</span><span class="tag tag-blue">${t.questions.length} questions</span></div>
          <div class="tags">${t.tags.map(x => `<span class="tag">${x}</span>`).join("")}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
            <span class="card-sub">${state.aptAttempts.filter(a => a.id === t.id).length} attempt(s)</span>
            <button class="btn btn-primary btn-sm" data-start-apt="${t.id}">Start test →</button>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="card">
      <h3>Test history</h3>
      ${taken === 0 ? `<p class="card-sub">No attempts yet. Your scores appear here after your first test.</p>` : ` <table class="data-table"> <thead><tr><th>Test</th><th>Score</th><th>Accuracy</th><th>Date</th></tr></thead> <tbody>${state.aptAttempts.slice().reverse().map(a => `<tr><td><strong>${a.title}</strong></td><td>${a.score}/${a.total}</td><td><span class="tag tag-green">${a.pct}\%</span></td><td>${a.date}</td></tr>`).join("")}</tbody>
        </table>
      `}
    </div>
  `;

  container.querySelectorAll("[data-start-apt]").forEach(btn => {
    btn.addEventListener("click", () => startAptQuiz(btn.dataset.startApt));
  });
}

function startAptQuiz(testId) {
  const test = APTITUDE_TESTS.find(t => t.id === testId);
  state.activeQuiz = { test, current: 0, answers: new Array(test.questions.length).fill(null), timeLeft: test.timeMin * 60, submitted: false };
  clearInterval(state.quizTimer);
  state.quizTimer = setInterval(() => {
    if (!state.activeQuiz || state.activeQuiz.submitted) { clearInterval(state.quizTimer); return; }
    state.activeQuiz.timeLeft--;
    const tEl = document.getElementById("quizTimer");
    if (tEl) {
      const m = Math.floor(state.activeQuiz.timeLeft / 60);
      const s = String(state.activeQuiz.timeLeft % 60).padStart(2, "0");
      tEl.textContent = `${m}:${s}`;
    }
    if (state.activeQuiz.timeLeft <= 0) submitAptQuiz();
  }, 1000);
  renderQuizRunner();
}

function renderQuizRunner() {
  const container = document.getElementById("workspaceContent");
  const qz = state.activeQuiz;
  const q = qz.test.questions[qz.current];
  const m = Math.floor(qz.timeLeft / 60);
  const s = String(qz.timeLeft % 60).padStart(2, "0");

  if (qz.submitted) {
    const score = qz.test.questions.reduce((acc, item, i) => acc + (qz.answers[i] === item.ans ? 1 : 0), 0);
    const pct = Math.round((score / qz.test.questions.length) * 100);
    container.innerHTML = `
      <div class="card" style="margin-bottom:18px">
        <div class="eyebrow">TEST RESULT</div>
        <h1 class="page-title">${qz.test.title}</h1>
        <p style="font-size:18px">Score: <strong>${score} / ${qz.test.questions.length}</strong> (${pct}% accuracy)</p>
        <div style="display:flex;gap:10px;margin-top:8px">
          <button class="btn btn-primary btn-sm" id="backAptBtn">Back to Aptitude Prep</button>
          <button class="btn btn-outline btn-sm" id="retryAptBtn">Retry test</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${qz.test.questions.map((item, i) => {
          const ok = qz.answers[i] === item.ans;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>Q${i + 1}. ${item.q}</strong>
                <span class="tag ${ok ? 'tag-green' : 'tag-red'}">${ok ? 'Correct' : 'Incorrect'}</span>
              </div>
              <div class="card-sub">Your answer: ${qz.answers[i] !== null ? item.opts[qz.answers[i]] : 'Skipped'} · Correct answer: <strong>${item.opts[item.ans]}</strong></div>
              <div class="concept-box">${item.exp}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    document.getElementById("backAptBtn").addEventListener("click", () => { state.activeQuiz = null; renderAptitude(); });
    document.getElementById("retryAptBtn").addEventListener("click", () => startAptQuiz(qz.test.id));
    return;
  }

  container.innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">${qz.test.cat}</div><h1 class="page-title" style="font-size:24px">${qz.test.title}</h1></div>
      <div style="display:flex;gap:10px;align-items:center">
        <span class="timer-pill" id="quizTimer">${m}:${s}</span>
        <button class="btn btn-outline btn-sm" id="exitAptBtn">Exit</button>
      </div>
    </div>
    <div class="quiz-layout">
      <div class="card">
        <div class="card-sub">Question ${qz.current + 1} of${qz.test.questions.length}</div>
        <h3 style="font-size:17px">${q.q}</h3>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${q.opts.map((opt, oi) => `<button class="quiz-option ${qz.answers[qz.current] === oi ? 'selected' : ''}" data-opt="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}</button>`).join("")}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px">
          <button class="btn btn-outline btn-sm" id="prevQBtn" ${qz.current === 0 ? 'disabled' : ''}>← Previous</button>
          ${qz.current < qz.test.questions.length - 1
            ? `<button class="btn btn-primary btn-sm" id="nextQBtn">Next →</button>`
            : `<button class="btn btn-primary btn-sm" id="submitQBtn">Submit Test</button>`}
        </div>
      </div>
      <div class="card">
        <h3>Question Palette</h3>
        <div class="quiz-palette">
          ${qz.test.questions.map((_, i) => `<button class="palette-btn ${i === qz.current ? 'current' : (qz.answers[i] !== null ? 'answered' : '')}" data-jump="${i}">${i + 1}</button>`).join("")}
        </div>
        <button class="btn btn-primary btn-block btn-sm" id="finishAptBtn" style="margin-top:8px">Finish &amp; Submit</button>
      </div>
    </div>
  `;

  document.getElementById("exitAptBtn").addEventListener("click", () => { clearInterval(state.quizTimer); state.activeQuiz = null; renderAptitude(); });
  document.getElementById("prevQBtn")?.addEventListener("click", () => { qz.current--; renderQuizRunner(); });
  document.getElementById("nextQBtn")?.addEventListener("click", () => { qz.current++; renderQuizRunner(); });
  document.getElementById("submitQBtn")?.addEventListener("click", submitAptQuiz);
  document.getElementById("finishAptBtn")?.addEventListener("click", submitAptQuiz);
  container.querySelectorAll("[data-opt]").forEach(btn => btn.addEventListener("click", () => { qz.answers[qz.current] = Number(btn.dataset.opt); renderQuizRunner(); }));
  container.querySelectorAll("[data-jump]").forEach(btn => btn.addEventListener("click", () => { qz.current = Number(btn.dataset.jump); renderQuizRunner(); }));
}

function submitAptQuiz() {
  clearInterval(state.quizTimer);
  const qz = state.activeQuiz;
  qz.submitted = true;
  const score = qz.test.questions.reduce((acc, item, i) => acc + (qz.answers[i] === item.ans ? 1 : 0), 0);
  const total = qz.test.questions.length;
  state.aptAttempts.push({ id: qz.test.id, title: qz.test.title, score, total, pct: Math.round((score / total) * 100), date: new Date().toLocaleDateString() });
  saveState();
  renderQuizRunner();
}