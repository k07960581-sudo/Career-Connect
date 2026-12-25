import { ICONS } from "./icons.js";
import { state, saveState } from "./state.js";

const WAVEFORMS = {
  sine: `<svg viewBox="0 0 360 110" width="100%" style="max-width:420px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px">
    <line x1="20" y1="55" x2="340" y2="55" stroke="#94a3b8" stroke-dasharray="4"/>
    <line x1="20" y1="12" x2="20" y2="98" stroke="#94a3b8"/>
    <path d="M20 55 Q60 5 100 55 T180 55 T260 55 T340 55" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <text x="24" y="20" font-size="10" fill="#475569">V(t) = Vm sin(ωt)</text>
    <text x="315" y="70" font-size="10" fill="#475569">t</text>
  </svg>`,
  hysteresis: `<svg viewBox="0 0 360 120" width="100%" style="max-width:420px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px">
    <line x1="20" y1="60" x2="340" y2="60" stroke="#94a3b8" stroke-dasharray="4"/>
    <line x1="180" y1="12" x2="180" y2="108" stroke="#94a3b8"/>
    <polyline points="40,95 230,95 230,25 320,25" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <polyline points="320,25 130,25 130,95 40,95" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5"/>
    <text x="220" y="109" font-size="10" fill="#2563eb">UTP</text>
    <text x="118" y="20" font-size="10" fill="#7c3aed">LTP</text>
    <text x="285" y="74" font-size="10" fill="#475569">Vin</text>
    <text x="186" y="20" font-size="10" fill="#475569">Vout</text>
  </svg>`,
  clipper: `<svg viewBox="0 0 360 110" width="100%" style="max-width:420px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px">
    <line x1="20" y1="55" x2="340" y2="55" stroke="#94a3b8" stroke-dasharray="4"/>
    <path d="M20 55 Q60 5 100 55 T180 55 T260 55 T340 55" fill="none" stroke="#cbd5e1" stroke-width="1.8" stroke-dasharray="4"/>
    <path d="M20 55 L42 30 L78 30 L100 55 Q140 105 180 55 L202 30 L238 30 L260 55 Q300 105 340 55" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <text x="45" y="23" font-size="10" fill="#2563eb">Clipped at +Vref</text>
  </svg>`
};

export const GATE_CURRICULUM = [
  {
    code: "ECE", paper: "GATE EC", color: "#7c3aed",
    name: "Electronics and Communication Engineering",
    desc: "Networks, Signals, EDC, Analog, Digital, Control, Communications and EMFT.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Networks, Signals & Systems",
        concepts: [
          {
            level: "Basic", title: "KCL, KVL & Nodal Analysis",
            explanation: "Kirchhoff's Current Law (KCL) states that the algebraic sum of currents entering a node is zero (conservation of charge). Kirchhoff's Voltage Law (KVL) states that the algebraic sum of voltages around a closed loop is zero (conservation of energy).",
            derivation: "At node V: (V - V1)/R1 + (V - V2)/R2 + V/R3 = 0\nMultiply by LCM and solve directly for node voltage V.",
            formulas: "Σ I_in = Σ I_out\nΣ V_loop = 0\nI = V / R",
            shortcut: "When a circuit has fewer nodes than meshes, pick Nodal Analysis. Set the node connected to the maximum branches as ground.",
            waveform: "sine",
            q: "KCL is based on conservation of:", opts: ["Energy", "Charge", "Momentum", "Power"], ans: 1,
            exp: "KCL directly represents conservation of electric charge at a node."
          },
          {
            level: "Intermediate", title: "Thevenin & Maximum Power Transfer",
            explanation: "Any linear two-terminal network can be replaced by a single voltage source Vth in series with resistance Rth. For maximum power transfer to a load in DC circuits, RL must equal Rth.",
            derivation: "P_L = I² R_L = (V_th / (R_th + R_L))² · R_L\nSet dP_L/dR_L = 0 ⇒ R_L = R_th\nSubstitute back ⇒ P_max = V_th² / (4 R_th)",
            formulas: "P_max (DC) = V_th² / (4 R_th)\nZ_L (AC) = Z_th*\nEfficiency at max power = 50%",
            shortcut: "For Rth, deactivate independent sources (short voltage sources, open current sources). Leave dependent sources active and apply a 1 V test source.",
            waveform: "",
            q: "If Vth = 12 V and Rth = 6 Ω, what is P_max in DC?", opts: ["4 W", "6 W", "12 W", "24 W"], ans: 1,
            exp: "P_max = 12² / (4 × 6) = 144 / 24 = 6 W."
          }
        ]
      },
      {
        name: "Analog Circuits",
        concepts: [
          {
            level: "Basic", title: "Precision Clippers & Clampers",
            explanation: "Clippers remove a portion of the input waveform above or below a reference level. Clampers shift the DC level of a periodic waveform using a diode and capacitor with RC >> T.",
            derivation: "For a positive clipper with Vref and silicon diode (Vγ = 0.7 V):\nClipping level = Vref + 0.7 V\nIn a precision op-amp clipper, diode drop is divided by open-loop gain A_OL.",
            formulas: "V_out(clip) = V_ref + V_γ\nV_out(clamp) = V_in ± V_m\nCondition: R·C ≥ 10·T",
            shortcut: "For clampers, find the input half-cycle where the diode is forward-biased first; the capacitor charges to peak Vm in that cycle.",
            waveform: "clipper",
            q: "To avoid waveform tilt in a diode clamper, the RC time constant must be:", opts: ["Much smaller than T", "Equal to T", "Much larger than T", "Zero"], ans: 2,
            exp: "RC >> T keeps the capacitor voltage nearly constant during the reverse-biased period."
          },
          {
            level: "Advanced", title: "Schmitt Trigger & Hysteresis",
            explanation: "A Schmitt trigger uses positive feedback to create two threshold voltages: Upper Trigger Point (UTP) and Lower Trigger Point (LTP). Hysteresis provides noise immunity.",
            derivation: "V+ = (V_in · R2 + V_out · R1) / (R1 + R2)\nSet V+ = 0 ⇒ UTP = +V_sat · (R1 / R2), LTP = -V_sat · (R1 / R2)",
            formulas: "V_H (Hysteresis) = UTP - LTP = 2 · V_sat · (R1 / R2)",
            shortcut: "Positive feedback goes to the non-inverting (+) terminal and creates hysteresis.",
            waveform: "hysteresis",
            q: "If UTP = +3 V and LTP = -3 V, the hysteresis width is:", opts: ["0 V", "3 V", "6 V", "9 V"], ans: 2,
            exp: "Hysteresis width = UTP - LTP = 3 - (-3) = 6 V."
          }
        ]
      },
      {
        name: "Digital Circuits",
        concepts: [
          {
            level: "Basic", title: "Ripple & Mod-N Counters",
            explanation: "Asynchronous (ripple) counters feed the output of one flip-flop as the clock to the next. A Mod-N counter cycles through N unique states before resetting.",
            derivation: "n flip-flops produce at most 2ⁿ states.\nSo for N states: 2ⁿ ≥ N ⇒ n = ceil(log₂(N)).",
            formulas: "n ≥ log₂(N)\nf_out = f_clk / N\nMax ripple delay = n · t_pd",
            shortcut: "For Mod-5, 2² = 4 < 5 ≤ 8 = 2³ ⇒ 3 flip-flops. Reset on state 5 (101) with NAND on Q2 and Q0.",
            waveform: "",
            q: "How many flip-flops are required for a Mod-5 counter?", opts: ["2", "3", "4", "5"], ans: 1,
            exp: "2³ = 8 ≥ 5, so 3 flip-flops are required."
          }
        ]
      },
      { name: "Electronic Devices (EDC)", concepts: [] },
      { name: "Control Systems", concepts: [] },
      { name: "Communications", concepts: [] },
      { name: "Electromagnetics (EMFT)", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "CSE", paper: "GATE CS", color: "#2563eb",
    name: "Computer Science and Engineering",
    desc: "Algorithms, Data Structures, OS, DBMS, COA, Networks, TOC and Compilers.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Algorithms",
        concepts: [
          {
            level: "Basic", title: "Asymptotic Complexity & Master Theorem",
            explanation: "Big-O gives an upper bound, Omega a lower bound, and Theta a tight bound. Master Theorem directly solves divide-and-conquer recurrences.",
            derivation: "T(n) = aT(n/b) + Θ(n^d)\n• d < log_b(a) ⇒ Θ(n^{log_b a})\n• d = log_b(a) ⇒ Θ(n^d log n)\n• d > log_b(a) ⇒ Θ(n^d)",
            formulas: "Merge Sort: T(n) = 2T(n/2) + n = Θ(n log n)\nBinary Search: T(n) = T(n/2) + 1 = Θ(log n)",
            shortcut: "Whenever a loop multiplies/divides the counter by 2, it contributes log₂(n).",
            waveform: "",
            q: "Time complexity of T(n) = 2T(n/2) + n is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: 1,
            exp: "Master Theorem Case 2 gives Θ(n log n)."
          }
        ]
      },
      { name: "Programming & Data Structures", concepts: [] },
      { name: "Operating Systems", concepts: [] },
      { name: "Databases (DBMS)", concepts: [] },
      { name: "Computer Networks", concepts: [] },
      { name: "Computer Organization & Architecture", concepts: [] },
      { name: "Theory of Computation", concepts: [] },
      { name: "Compiler Design", concepts: [] },
      { name: "Digital Logic", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "EEE", paper: "GATE EE", color: "#d97706",
    name: "Electrical and Electronics Engineering",
    desc: "Circuits, Machines, Power Systems, Power Electronics, Control and Measurements.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      { name: "Electric Circuits", concepts: [] },
      { name: "Electrical Machines", concepts: [] },
      { name: "Power Systems", concepts: [] },
      { name: "Power Electronics", concepts: [] },
      { name: "Control Systems", concepts: [] },
      { name: "Signals and Systems", concepts: [] },
      { name: "Electromagnetic Fields", concepts: [] },
      { name: "Measurements", concepts: [] },
      { name: "Analog & Digital Electronics", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "ME", paper: "GATE ME", color: "#334155",
    name: "Mechanical Engineering",
    desc: "Thermodynamics, SOM, Fluid Mechanics, Heat Transfer, TOM and Manufacturing.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      { name: "Thermodynamics", concepts: [] },
      { name: "Fluid Mechanics", concepts: [] },
      { name: "Heat Transfer", concepts: [] },
      { name: "Strength of Materials", concepts: [] },
      { name: "Theory of Machines", concepts: [] },
      { name: "Machine Design", concepts: [] },
      { name: "Manufacturing Engineering", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "CE", paper: "GATE CE", color: "#059669",
    name: "Civil Engineering",
    desc: "Structures, Geotechnical, Hydraulics, Environment, Transportation and Geomatics.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      { name: "Structural Analysis", concepts: [] },
      { name: "Solid Mechanics", concepts: [] },
      { name: "Geotechnical Engineering", concepts: [] },
      { name: "Environmental Engineering", concepts: [] },
      { name: "Transportation Engineering", concepts: [] },
      { name: "Fluid Mechanics & Hydraulics", concepts: [] },
      { name: "Geomatics (Surveying)", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  }
];

export function renderGate() {
  const c = document.getElementById("workspaceContent");

  if (!state.activeBranch) {
    const testsTaken = state.gateAttempts.length;
    const avgAcc = testsTaken ? Math.round(state.gateAttempts.reduce((s, a) => s + a.acc, 0) / testsTaken) : 0;
    c.innerHTML = `
      <div class="eyebrow">ENGINEERING LEARNING &amp; GATE PREPARATION</div>
      <h1 class="page-title">Branch-wise curriculum, concept notes and mocks</h1>
      <p class="page-subtitle">Choose your branch → pick a subject → study concepts from Basic to Advanced with waveforms, derivations, formulas, shortcuts and practice tests.</p>
      <div class="grid-4" style="margin-bottom:22px">
        <div class="card kpi-card"><div class="kpi-top">${ICONS.check}</div><div class="kpi-val">${state.completedTopics.length}</div><strong>Concepts completed</strong><span class="card-sub">saved in browser</span></div>
        <div class="card kpi-card"><div class="kpi-top">${ICONS.trophy}</div><div class="kpi-val">${testsTaken}</div><strong>Tests taken</strong><span class="card-sub">topic quizzes</span></div>
        <div class="card kpi-card"><div class="kpi-top">${ICONS.target}</div><div class="kpi-val">${avgAcc}%</div><strong>Average accuracy</strong><span class="card-sub">across GATE practice</span></div>
        <div class="card kpi-card" style="background:#eef2ff;border-color:#c7d2fe"><div class="kpi-top" style="color:var(--primary)">${ICONS.file}</div><strong>Official Papers</strong><span class="card-sub">IIT Guwahati archive</span><a href="https://gate2026.iitg.ac.in/download.html" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="margin-top:6px">Open PDFs ↗</a></div>
      </div>
      <h2 style="font-size:20px;margin-bottom:12px">Choose your branch</h2>
      <div class="grid-3">
        ${GATE_CURRICULUM.map(b => `
          <div class="card card-hover" data-branch="${b.code}">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <div style="background:${b.color};color:#fff;font-weight:700;padding:8px 12px;border-radius:9px;font-size:13px">${b.code}</div>
              <span class="badge-soft">${b.paper}</span>
            </div>
            <div class="card-title">${b.name}</div>
            <div class="card-sub">${b.desc}</div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-top:auto">
              <span>${b.subjects.length} subjects</span>
              <span style="color:var(--primary);font-weight:600">Open subjects →</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    c.querySelectorAll("[data-branch]").forEach(el => {
      el.addEventListener("click", () => {
        state.activeBranch = el.dataset.branch;
        state.activeSubject = null;
        state.activeConcept = null;
        renderGate();
      });
    });
    return;
  }

  const branch = GATE_CURRICULUM.find(b => b.code === state.activeBranch);

  if (state.activeSubject === null) {
    c.innerHTML = `
      <button class="btn-link" id="backBranchesBtn" style="margin-bottom:10px">← Back to branches</button>
      <div class="eyebrow">${branch.paper} · SUBJECTS</div>
      <h1 class="page-title">${branch.code} — ${branch.name}</h1>
      <p class="page-subtitle">Select a subject to view concepts from Basic to Advanced.</p>
      <div class="grid-3" style="margin-bottom:22px">
        ${branch.subjects.map((sub, si) => `
          <div class="card card-hover quick-card" data-sub="${si}">
            <div>
              <div class="card-title">${sub.name}</div>
              <div class="card-sub">${sub.concepts.length ? sub.concepts.length + " concept(s)" : "Syllabus added · notes coming soon"}</div>
            </div>
            ${ICONS.arrow}
          </div>
        `).join("")}
      </div>
      <div class="card" style="flex-direction:row;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div><strong>Official Previous Year GATE Papers (${branch.paper})</strong><div class="card-sub">Download verified question papers and answer keys directly from IIT Guwahati.</div></div>
        <a href="${branch.qpUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Official Archive ↗</a>
      </div>
    `;
    document.getElementById("backBranchesBtn").addEventListener("click", () => { state.activeBranch = null; renderGate(); });
    c.querySelectorAll("[data-sub]").forEach(el => {
      el.addEventListener("click", () => { state.activeSubject = Number(el.dataset.sub); state.activeConcept = null; renderGate(); });
    });
    return;
  }

  const subject = branch.subjects[state.activeSubject];

  if (state.activeConcept === null) {
    c.innerHTML = `
      <button class="btn-link" id="backSubjectsBtn" style="margin-bottom:10px">← Back to ${branch.code} subjects</button>
      <div class="eyebrow">${branch.code} · ${subject.name}</div>
      <h1 class="page-title">${subject.name}</h1>
      <p class="page-subtitle">Ordered from Basic to Advanced. Click any concept for explanation, waveform/diagram, derivation, formulas, shortcuts and test.</p>
      ${subject.concepts.length === 0 ? `
        <div class="empty-state"><h3>Detailed notes for ${subject.name} are being added</h3><p>Use the official GATE archive below for verified previous year questions.</p><br/><a href="${branch.qpUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open Official GATE Papers ↗</a></div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:12px">
          ${subject.concepts.map((con, ci) => {
            const done = state.completedTopics.includes(`${branch.code}-${state.activeSubject}-${ci}`);
            return `
              <div class="card card-hover quick-card" data-con="${ci}">
                <div>
                  <div class="tags" style="margin-bottom:6px">
                    <span class="tag ${con.level === 'Basic' ? 'tag-green' : con.level === 'Advanced' ? 'tag-purple' : 'tag-blue'}">${con.level}</span>
                    ${done ? `<span class="tag tag-green">Completed</span>` : ""}
                  </div>
                  <div class="card-title">${con.title}</div>
                </div>
                <span style="color:var(--primary);font-weight:600;font-size:13px">Study →</span>
              </div>
            `;
          }).join("")}
        </div>
      `}
    `;
    document.getElementById("backSubjectsBtn").addEventListener("click", () => { state.activeSubject = null; renderGate(); });
    c.querySelectorAll("[data-con]").forEach(el => {
      el.addEventListener("click", () => { state.activeConcept = Number(el.dataset.con); renderGate(); });
    });
    return;
  }

  const con = subject.concepts[state.activeConcept];
  const cid = `${branch.code}-${state.activeSubject}-${state.activeConcept}`;
  const done = state.completedTopics.includes(cid);

  c.innerHTML = `
    <button class="btn-link" id="backConceptsBtn" style="margin-bottom:10px">← Back to ${subject.name} concepts</button>
    <div class="card" style="gap:16px">
      <div class="card-head">
        <div>
          <span class="tag ${con.level === 'Basic' ? 'tag-green' : con.level === 'Advanced' ? 'tag-purple' : 'tag-blue'}">${con.level}</span>
          <h1 class="page-title" style="font-size:26px;margin-top:8px">${con.title}</h1>
        </div>
        <button class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-sm" id="toggleDoneBtn">${done ? 'Completed' : 'Mark complete'}</button>
      </div>
      <div class="concept-box"><strong>Detailed Explanation</strong><p style="margin-top:6px">${con.explanation}</p></div>
      ${con.waveform && WAVEFORMS[con.waveform] ? `<div><strong style="font-size:13px;display:block;margin-bottom:6px">Waveform / Diagram</strong>${WAVEFORMS[con.waveform]}</div>` : ""}
      <div class="formula-box"><strong>Derivation</strong><br/>${con.derivation.replace(/\n/g, "<br/>")}</div>
      <div class="formula-box" style="background:#f8fafc;border-color:#cbd5e1;color:#0f172a"><strong>Key Formulas</strong><br/>${con.formulas.replace(/\n/g, "<br/>")}</div>
      <div class="concept-box" style="background:#fefce8;border-color:#fde68a"><strong>Shortcut Trick:</strong> ${con.shortcut}</div>
      <div style="border-top:1px solid var(--border);padding-top:14px">
        <div class="eyebrow">TOPIC PRACTICE TEST (GATE PATTERN)</div>
        <p style="font-size:15px;font-weight:600;margin:6px 0 12px">${con.q}</p>
        <div class="grid-2" style="gap:8px">
          ${con.opts.map((opt, oi) => `<button class="quiz-option" data-gopt="${oi}"><strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}</button>`).join("")}
        </div>
        <div id="gate-concept-exp" class="card-sub" style="margin-top:10px"></div>
      </div>
    </div>
  `;

  document.getElementById("backConceptsBtn").addEventListener("click", () => { state.activeConcept = null; renderGate(); });
  document.getElementById("toggleDoneBtn").addEventListener("click", () => {
    const idx = state.completedTopics.indexOf(cid);
    if (idx === -1) state.completedTopics.push(cid);
    else state.completedTopics.splice(idx, 1);
    saveState();
    renderGate();
  });
  c.querySelectorAll("[data-gopt]").forEach(btn => {
    btn.addEventListener("click", () => {
      const ok = Number(btn.dataset.gopt) === con.ans;
      document.getElementById("gate-concept-exp").innerHTML = ok
        ? `<strong style="color:var(--green)">Correct!</strong> ${con.exp}`
        : `<strong style="color:#b91c1c">Incorrect.</strong> ${con.exp}`;
      btn.classList.add("selected");
      state.gateAttempts.push({ cid, acc: ok ? 100 : 0, date: new Date().toLocaleDateString() });
      saveState();
    });
  });
}