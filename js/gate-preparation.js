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
  </svg>`,
  step: `<svg viewBox="0 0 360 110" width="100%" style="max-width:420px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px">
    <line x1="20" y1="85" x2="340" y2="85" stroke="#94a3b8"/>
    <line x1="40" y1="12" x2="40" y2="98" stroke="#94a3b8"/>
    <polyline points="20,85 90,85 90,30 330,30" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
    <text x="52" y="24" font-size="10" fill="#7c3aed">u(t) = 1 for t ≥ 0</text>
    <text x="315" y="99" font-size="10" fill="#475569">t</text>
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
            explanation: "Kirchhoff's Current Law (KCL) states that the algebraic sum of currents entering a node is zero (charge conservation). Kirchhoff's Voltage Law (KVL) states that the algebraic sum of voltages around a closed loop is zero (energy conservation).",
            derivation: "At node V: (V - V1)/R1 + (V - V2)/R2 + V/R3 = 0\nMultiply by LCM and solve directly for node voltage V.",
            formulas: "Σ I_in = Σ I_out\nΣ V_loop = 0\nI = V / R",
            shortcut: "When a circuit has fewer nodes than meshes, pick Nodal Analysis. Set the node connected to the maximum branches as ground.",
            waveform: "sine",
            q: "KCL is based on conservation of:", opts: ["Energy", "Charge", "Momentum", "Power"], ans: 1,
            exp: "KCL directly represents conservation of electric charge at a node."
          },
          {
            level: "Basic", title: "Unit Step, Impulse & Ramp Signals",
            explanation: "Elementary continuous-time signals form the building blocks for LTI system analysis. Unit step u(t) = 1 for t ≥ 0, unit impulse δ(t) has unit area at t = 0, and unit ramp r(t) = t·u(t).",
            derivation: "d/dt [u(t)] = δ(t)\n∫_{-∞}^{t} δ(τ) dτ = u(t)\n∫_{-∞}^{t} u(τ) dτ = t·u(t) = r(t)",
            formulas: "u(t) = 1 (t ≥ 0), 0 (t < 0)\n∫_{-∞}^{∞} δ(t) dt = 1\nr(t) = t·u(t)",
            shortcut: "Differentiating a ramp gives a step; differentiating a step gives an impulse; integrating goes the reverse way.",
            waveform: "step",
            q: "The derivative of a unit step signal u(t) is:", opts: ["Ramp r(t)", "Impulse δ(t)", "Step u(t)", "0"], ans: 1,
            exp: "d/dt[u(t)] = δ(t)."
          },
          {
            level: "Intermediate", title: "Thevenin, Norton & Maximum Power Transfer",
            explanation: "Any linear two-terminal network can be replaced by a single voltage source Vth in series with Rth (Thevenin) or current source In in parallel with Rn (Norton). Maximum DC power transfers to RL when RL = Rth.",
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
            derivation: "For a positive clipper with Vref and diode drop Vγ:\nClipping level = Vref + Vγ\nIn a precision op-amp clipper, diode drop is divided by open-loop gain A_OL.",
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
            level: "Basic", title: "Boolean Algebra, De Morgan & K-Maps",
            explanation: "Boolean algebra simplifies logic expressions using postulates and De Morgan's theorems. K-Maps group adjacent minterms (1, 2, 4, 8) to obtain minimal SOP or POS expressions.",
            derivation: "De Morgan's Law: (A + B)' = A'·B' and (A·B)' = A' + B'\nEach group of 2^k adjacent 1s in an n-variable K-map eliminates k variables.",
            formulas: "Max minterms for n variables = 2^n\nConsensus theorem: AB + A'C + BC = AB + A'C",
            shortcut: "Always wrap around edges of the K-map and form the largest possible power-of-2 groups first.",
            waveform: "",
            q: "By De Morgan's theorem, (X·Y)' is equal to:", opts: ["X' + Y'", "X'·Y'", "X + Y'", "X' + Y"], ans: 0,
            exp: "Complement of a product equals the sum of complements: X' + Y'."
          },
          {
            level: "Advanced", title: "Flip-Flops & Mod-N Counters",
            explanation: "Sequential circuits depend on present inputs and past state stored in flip-flops. A Mod-N counter cycles through N unique states before resetting.",
            derivation: "n flip-flops produce at most 2ⁿ states.\nSo for N states: 2ⁿ ≥ N ⇒ n = ceil(log₂(N)).",
            formulas: "n ≥ log₂(N)\nf_out = f_clk / N\nMax ripple delay = n · t_pd",
            shortcut: "For Mod-5, 2² = 4 < 5 ≤ 8 = 2³ ⇒ 3 flip-flops. Reset on state 5 (101) with NAND on Q2 and Q0.",
            waveform: "",
            q: "How many flip-flops are required to build a Mod-5 counter?", opts: ["2", "3", "4", "5"], ans: 1,
            exp: "2³ = 8 ≥ 5, so 3 flip-flops are required."
          }
        ]
      },
      {
        name: "Electronic Devices (EDC)",
        concepts: [
          {
            level: "Basic", title: "PN Junction & Mass Action Law",
            explanation: "Under thermal equilibrium in a semiconductor, the product of electron concentration (n) and hole concentration (p) equals the square of intrinsic carrier concentration (n_i²).",
            derivation: "n·p = n_i²\nFor N-type (N_D >> n_i): n ≈ N_D, p ≈ n_i² / N_D",
            formulas: "n·p = n_i²\nV_T = kT / q ≈ 26 mV at 300 K",
            shortcut: "Increasing temperature increases n_i sharply, which increases minority carrier concentration and reverse saturation current.",
            waveform: "",
            q: "In thermal equilibrium, n·p equals:", opts: ["n_i", "n_i²", "N_D", "N_A"], ans: 1,
            exp: "By the mass action law, n·p = n_i²."
          }
        ]
      },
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
          },
          {
            level: "Intermediate", title: "Sorting Lower Bound & Heapify",
            explanation: "Comparison-based sorting has an Ω(n log n) lower bound in the worst case. Binary heaps build in linear O(n) time bottom-up.",
            derivation: "A decision tree for sorting n elements has n! leaves.\n2^h ≥ n! ⇒ h ≥ log₂(n!) = Ω(n log n).",
            formulas: "Build-Heap time = Θ(n)\nExtract-Min / Insert = O(log n)",
            shortcut: "Building a heap bottom-up takes O(n), not O(n log n), because most nodes are near the bottom.",
            waveform: "",
            q: "Building a binary heap from n unsorted elements takes:", opts: ["O(n log n)", "Θ(n)", "O(n²)", "O(log n)"], ans: 1,
            exp: "Bottom-up heapify runs in Θ(n) time."
          }
        ]
      },
      {
        name: "Operating Systems",
        concepts: [
          {
            level: "Basic", title: "Process States & CPU Scheduling",
            explanation: "Processes transition across New, Ready, Running, Waiting, and Terminated states. Non-preemptive SJF minimizes average waiting time.",
            derivation: "Turnaround Time (TAT) = Completion Time - Arrival Time\nWaiting Time (WT) = TAT - Burst Time",
            formulas: "WT = TAT - BT\nNon-preemptive SJF minimizes average WT",
            shortcut: "Context switching across threads of the same process is faster than across processes.",
            waveform: "",
            q: "Non-preemptive SJF minimizes:", opts: ["Turnaround time", "Average waiting time", "Response time", "Page faults"], ans: 1,
            exp: "Shortest Job First is optimal for average waiting time."
          },
          {
            level: "Advanced", title: "Paging & TLB Effective Access Time",
            explanation: "Paging eliminates external fragmentation by mapping logical pages to physical frames. A TLB caches recent page translations.",
            derivation: "EAT = α(t_TLB + t_mem) + (1 - α)(t_TLB + 2·t_mem)",
            formulas: "EAT = α(t_TLB + t_mem) + (1 - α)(t_TLB + 2·t_mem)",
            shortcut: "Belady's anomaly can occur in FIFO page replacement, but never in LRU.",
            waveform: "",
            q: "Paging eliminates which type of fragmentation?", opts: ["Internal", "External", "Both", "None"], ans: 1,
            exp: "Paging removes external fragmentation."
          }
        ]
      },
      {
        name: "Databases (DBMS)",
        concepts: [
          {
            level: "Intermediate", title: "Functional Dependencies & BCNF",
            explanation: "A functional dependency X → Y means equal X values always have equal Y values. A relation is in BCNF if for every non-trivial FD X → Y, X is a superkey.",
            derivation: "Closure X⁺ includes all attributes functionally determined by X.\nIf X⁺ contains all attributes, X is a superkey.",
            formulas: "Max FDs possible on n attributes = 2^{2^n} (theoretical)\nBCNF: every determinant X is a superkey",
            shortcut: "An attribute that never appears on the RHS of any FD must be part of every candidate key.",
            waveform: "",
            q: "In BCNF, every non-trivial functional dependency X → Y requires X to be:", opts: ["A prime attribute", "A superkey", "A foreign key", "Single attribute"], ans: 1,
            exp: "BCNF strictly requires the left-hand side X of every non-trivial FD to be a superkey."
          }
        ]
      },
      { name: "Programming & Data Structures", concepts: [] },
      { name: "Computer Networks", concepts: [] },
      { name: "Computer Organization & Architecture", concepts: [] },
      { name: "Theory of Computation", concepts: [] },
      { name: "Compiler Design", concepts: [] },
      { name: "Digital Logic", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "ISE", paper: "GATE CS / IT", color: "#0284c7",
    name: "Information Science and Engineering",
    desc: "Data Structures, Algorithms, OS, DBMS, Computer Networks, Software Engineering and Web Systems.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Data Structures & Algorithms",
        concepts: [
          {
            level: "Basic", title: "Binary Search Trees & Traversal Orders",
            explanation: "In a Binary Search Tree (BST), left child values are smaller and right child values are larger than the root. Inorder traversal of a valid BST yields sorted order.",
            derivation: "Balanced BST height h ≈ log₂(n)\nSearch / Insert / Delete time = O(h) = O(log n) in balanced tree, O(n) skewed.",
            formulas: "Balanced BST operations = O(log n)\nMax nodes at level L (0-indexed) = 2^L",
            shortcut: "Always verify a BST using inorder traversal — strictly increasing sequence confirms BST property.",
            waveform: "",
            q: "Inorder traversal of a Binary Search Tree produces keys in:", opts: ["Random order", "Reverse order", "Sorted ascending order", "Level order"], ans: 2,
            exp: "Left → Root → Right traversal on a BST outputs elements in ascending order."
          }
        ]
      },
      {
        name: "Computer Networks",
        concepts: [
          {
            level: "Intermediate", title: "Subnetting, CIDR & TCP Congestion Control",
            explanation: "CIDR divides IP address blocks using prefix length /n. TCP uses slow start and congestion avoidance to adapt sending rate.",
            derivation: "For a /27 subnet: host bits = 32 - 27 = 5\nTotal addresses = 2⁵ = 32; usable host IPs = 32 - 2 = 30.",
            formulas: "Usable hosts = 2^(32 - prefix) - 2 (for IPv4)\nBandwidth-Delay Product = Bandwidth × RTT",
            shortcut: "Slow start doubles congestion window (cwnd) every RTT until reaching ssthresh.",
            waveform: "",
            q: "How many usable host IP addresses are in a /28 IPv4 subnet?", opts: ["16", "14", "30", "32"], ans: 1,
            exp: "32 - 28 = 4 host bits ⇒ 2⁴ - 2 = 16 - 2 = 14 usable host addresses."
          }
        ]
      },
      { name: "Operating Systems", concepts: [] },
      { name: "Database Management Systems", concepts: [] },
      { name: "Software Engineering", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "AI & DS", paper: "GATE DA", color: "#9333ea",
    name: "Artificial Intelligence and Data Science",
    desc: "Probability, Linear Algebra, Machine Learning, Search, Neural Networks and Data Mining.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Probability & Statistics",
        concepts: [
          {
            level: "Basic", title: "Bayes' Theorem & Conditional Probability",
            explanation: "Bayes' theorem updates prior probability using new evidence to compute posterior probability. Widely used in Naive Bayes classifiers.",
            derivation: "P(A | B) = [ P(B | A) · P(A) ] / P(B)\nWhere P(B) = P(B | A)·P(A) + P(B | A')·P(A')",
            formulas: "P(A ∩ B) = P(A | B) · P(B)\nBayes: P(A | B) = P(B | A)P(A) / P(B)",
            shortcut: "If A and B are independent events, P(A ∩ B) = P(A) · P(B) and P(A | B) = P(A).",
            waveform: "",
            q: "If A and B are independent events with P(A)=0.4 and P(B)=0.5, P(A ∩ B) is:", opts: ["0.9", "0.2", "0.1", "0.8"], ans: 1,
            exp: "For independent events, P(A ∩ B) = 0.4 × 0.5 = 0.2."
          }
        ]
      },
      {
        name: "Machine Learning",
        concepts: [
          {
            level: "Intermediate", title: "Bias-Variance Tradeoff & Overfitting",
            explanation: "High bias causes underfitting (too simple model); high variance causes overfitting (memorizes training noise). Good models balance both to minimize test error.",
            derivation: "Expected Error ≈ Bias² + Variance + Irreducible Noise",
            formulas: "Error = Bias² + Variance + Noise\nRegularization helps reduce variance / overfitting",
            shortcut: "High training accuracy with poor test accuracy indicates overfitting (high variance).",
            waveform: "",
            q: "When a model performs very well on training data but poorly on unseen test data, it suffers from:", opts: ["Underfitting", "Overfitting", "High bias only", "Zero variance"], ans: 1,
            exp: "Overfitting occurs when a model fits training noise and generalizes poorly."
          }
        ]
      },
      { name: "Linear Algebra & Calculus", concepts: [] },
      { name: "Search & Optimization", concepts: [] },
      { name: "Deep Learning", concepts: [] }
    ]
  },
  {
    code: "EEE", paper: "GATE EE", color: "#d97706",
    name: "Electrical and Electronics Engineering",
    desc: "Circuits, Machines, Power Systems, Power Electronics, Control and Measurements.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Electric Circuits",
        concepts: [
          {
            level: "Basic", title: "AC RMS Value & Power Factor",
            explanation: "Root-Mean-Square (RMS) value gives the equivalent DC value producing the same heat in a resistor. Power factor is cos(φ), the ratio of active power to apparent power.",
            derivation: "For sinusoidal v(t) = V_m sin(ωt):\nV_rms = sqrt( (1/T) ∫_0^T V_m² sin²(ωt) dt ) = V_m / sqrt(2)",
            formulas: "V_rms = V_m / √2 ≈ 0.707 V_m\nP = V_rms · I_rms · cos(φ)",
            shortcut: "Purely resistive load has pf = 1; purely inductive or capacitive load has pf = 0.",
            waveform: "sine",
            q: "RMS value of V(t) = 100 sin(ωt) is:", opts: ["100 V", "70.7 V", "50 V", "141.4 V"], ans: 1,
            exp: "100 / √2 ≈ 70.7 V."
          }
        ]
      },
      {
        name: "Electrical Machines",
        concepts: [
          {
            level: "Intermediate", title: "Transformer EMF Equation & Turns Ratio",
            explanation: "An alternating flux induces EMF in both primary and secondary windings according to Faraday's law. Turns ratio relates primary and secondary voltages.",
            derivation: "Φ(t) = Φ_m sin(ωt)\ne = -N (dΦ/dt) ⇒ E_rms = 4.44 · f · N · Φ_m",
            formulas: "E_rms = 4.44 · f · N · Φ_m\nV_1 / V_2 = N_1 / N_2 = I_2 / I_1",
            shortcut: "Frequency remains the same on both primary and secondary sides of an ideal transformer.",
            waveform: "",
            q: "In an ideal transformer, frequency on the secondary side is:", opts: ["Doubled", "Halved", "Same as primary", "Zero"], ans: 2,
            exp: "Transformers do not change supply frequency."
          }
        ]
      },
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
      {
        name: "Thermodynamics",
        concepts: [
          {
            level: "Basic", title: "First Law & Carnot Efficiency",
            explanation: "The First Law of Thermodynamics states energy conservation: heat added equals change in internal energy plus work done. Carnot cycle gives maximum efficiency between two reservoir temperatures.",
            derivation: "δQ = dU + δW\nη_Carnot = 1 - (T_L / T_H) (temperatures in Kelvin)",
            formulas: "ΔU = Q - W\nη_Carnot = 1 - T_L / T_H",
            shortcut: "Always convert °C to Kelvin (+273) before using Carnot efficiency formulas.",
            waveform: "",
            q: "Carnot engine operates between 600 K and 300 K. Efficiency is:", opts: ["25%", "50%", "75%", "100%"], ans: 1,
            exp: "η = 1 - (300 / 600) = 0.5 = 50%."
          }
        ]
      },
      {
        name: "Strength of Materials",
        concepts: [
          {
            level: "Intermediate", title: "Hooke's Law & Axial Elongation",
            explanation: "Within the elastic limit, stress is directly proportional to strain (σ = E·ε). Axial elongation of a uniform bar under load P is PL/AE.",
            derivation: "σ = P / A, ε = ΔL / L\nSince E = σ / ε ⇒ ΔL = (P · L) / (A · E)",
            formulas: "σ = E · ε\nΔL = P·L / (A·E)",
            shortcut: "Young's modulus E is a material property — doubling length does not change E.",
            waveform: "",
            q: "Axial elongation of a bar under tensile load P is:", opts: ["PA/LE", "PL/AE", "AE/PL", "LE/PA"], ans: 1,
            exp: "ΔL = PL / AE."
          }
        ]
      },
      { name: "Fluid Mechanics", concepts: [] },
      { name: "Heat Transfer", concepts: [] },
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
      {
        name: "Geotechnical Engineering",
        concepts: [
          {
            level: "Basic", title: "Void Ratio, Porosity & Degree of Saturation",
            explanation: "Void ratio (e) is the ratio of volume of voids to volume of solids. Porosity (n) is the ratio of volume of voids to total volume.",
            derivation: "e = V_v / V_s, n = V_v / V\nSince V = V_s + V_v ⇒ n = e / (1 + e) and e = n / (1 - n)",
            formulas: "n = e / (1 + e)\ne = n / (1 - n)\ne·S_r = w·G",
            shortcut: "Porosity n is always less than 1 (or 100%), while void ratio e can be greater than 1.",
            waveform: "",
            q: "If void ratio e = 0.5, porosity n is:", opts: ["0.25", "0.33", "0.50", "0.67"], ans: 1,
            exp: "n = e / (1 + e) = 0.5 / 1.5 = 1/3 ≈ 0.33."
          }
        ]
      },
      {
        name: "Fluid Mechanics & Hydraulics",
        concepts: [
          {
            level: "Intermediate", title: "Continuity & Bernoulli's Equation",
            explanation: "Continuity equation expresses mass conservation for steady incompressible flow (A₁V₁ = A₂V₂). Bernoulli's equation relates pressure, velocity, and elevation heads.",
            derivation: "Q = A₁·V₁ = A₂·V₂\nP/ρg + V²/(2g) + z = constant (along a streamline)",
            formulas: "A₁V₁ = A₂V₂\nH = P/γ + V²/(2g) + z",
            shortcut: "In a converging pipe (smaller area), flow velocity increases and static pressure decreases.",
            waveform: "",
            q: "Steady incompressible flow continuity equation is:", opts: ["A₁V₁ = A₂V₂", "P₁V₁ = P₂V₂", "A₁/V₁ = A₂/V₂", "V₁ + V₂ = const"], ans: 0,
            exp: "Discharge Q = A·V remains constant along a stream tube."
          }
        ]
      },
      { name: "Structural Analysis", concepts: [] },
      { name: "Solid Mechanics", concepts: [] },
      { name: "Environmental Engineering", concepts: [] },
      { name: "Transportation Engineering", concepts: [] },
      { name: "Geomatics (Surveying)", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "CH", paper: "GATE CH", color: "#0d9488",
    name: "Chemical Engineering",
    desc: "Process Calculations, Thermodynamics, Fluid Mechanics, Heat & Mass Transfer, CRE.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Chemical Reaction Engineering",
        concepts: [
          {
            level: "Basic", title: "Rate Law & First-Order Conversion",
            explanation: "Reaction rate (-r_A) depends on reactant concentration and temperature via the Arrhenius law. For first-order batch kinetics, concentration decays exponentially with time.",
            derivation: "-dC_A/dt = k·C_A ⇒ ln(C_{A0}/C_A) = k·t\nSince C_A = C_{A0}(1 - X_A) ⇒ -ln(1 - X_A) = k·t",
            formulas: "k = A · exp(-E / (R·T))\nt_{1/2} = ln(2) / k ≈ 0.693 / k",
            shortcut: "For a first-order reaction, half-life t_{1/2} is independent of initial concentration C_{A0}.",
            waveform: "",
            q: "Half-life of a first-order reaction depends on:", opts: ["Initial concentration", "Rate constant k only", "Pressure only", "Volume"], ans: 1,
            exp: "t_{1/2} = 0.693 / k, which is independent of initial concentration."
          }
        ]
      },
      { name: "Mass Transfer", concepts: [] },
      { name: "Heat Transfer", concepts: [] },
      { name: "Process Control", concepts: [] },
      { name: "Engineering Mathematics", concepts: [] }
    ]
  },
  {
    code: "BT", paper: "GATE BT", color: "#16a34a",
    name: "Biotechnology",
    desc: "Biochemistry, Microbiology, Genetics, Molecular Biology, Bioprocess and Immunology.",
    qpUrl: "https://gate2026.iitg.ac.in/download.html",
    subjects: [
      {
        name: "Bioprocess Engineering",
        concepts: [
          {
            level: "Basic", title: "Monod Kinetics & Specific Growth Rate",
            explanation: "Microbial specific growth rate (μ) relates to limiting substrate concentration (S) through the Monod model, similar to Michaelis-Menten enzyme kinetics.",
            derivation: "μ = (μ_max · S) / (K_s + S)\nWhen S = K_s, μ = μ_max / 2",
            formulas: "μ = μ_max · S / (K_s + S)\nDoubling time t_d = ln(2) / μ",
            shortcut: "Substrate concentration S equal to saturation constant K_s gives half of maximum specific growth rate.",
            waveform: "",
            q: "In Monod kinetics, when substrate concentration S equals K_s, specific growth rate μ is:", opts: ["μ_max", "μ_max / 2", "2·μ_max", "0"], ans: 1,
            exp: "μ = (μ_max · K_s) / (K_s + K_s) = μ_max / 2."
          }
        ]
      },
      { name: "Molecular Biology & Genetics", concepts: [] },
      { name: "Microbiology", concepts: [] },
      { name: "Biochemistry", concepts: [] },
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