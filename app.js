// ================= DATA =================
const CLOSING_THIS_MONTH = [
  { day: '27', title: 'Graduate Engineer Trainee', subtitle: 'Bharat Electronics · government job', date: '27 Dec 2026', page: 'placements' },
  { day: '28', title: 'Software Engineer', subtitle: 'Palo Alto Networks · off campus drive', date: '28 Dec 2026', page: 'placements' },
  { day: '30', title: 'Scientist B', subtitle: 'DRDO · government job', date: '30 Dec 2026', page: 'placements' }
];

const COMPANIES = [
  { id: 'cmp-1', name: 'Bharat Electronics (BEL)', category: 'Defence & Electronics PSU', location: 'Bengaluru, Karnataka', branches: ['ECE', 'EEE', 'CSE', 'ME'], ctc: '12.5 – 14 LPA', process: 'Written Test + Technical Interview', url: 'https://bel-india.in/careers/' },
  { id: 'cmp-2', name: 'Palo Alto Networks', category: 'Cybersecurity & Cloud', location: 'Bengaluru, Karnataka', branches: ['CSE', 'ISE', 'ECE', 'AIML'], ctc: '18 – 26 LPA', process: 'Coding Assessment + 2 Technical + HR', url: 'https://jobs.paloaltonetworks.com/' },
  { id: 'cmp-3', name: 'DRDO', category: 'Defence R&D (Govt. of India)', location: 'Pan-India Labs', branches: ['ECE', 'CSE', 'EEE', 'ME', 'CE'], ctc: '11 – 14 LPA (Level 10)', process: 'GATE Score / Written Exam + Interview', url: 'https://www.drdo.gov.in/careers' },
  { id: 'cmp-4', name: 'Texas Instruments India', category: 'Semiconductors & Analog/VLSI', location: 'Bengaluru, Karnataka', branches: ['ECE', 'EEE'], ctc: '16 – 22 LPA', process: 'Core Circuits/Digital Test + Interviews', url: 'https://careers.ti.com/' },
  { id: 'cmp-5', name: 'Bosch Global Software', category: 'Automotive & Embedded Systems', location: 'Bengaluru, Karnataka', branches: ['ECE', 'EEE', 'CSE', 'ME'], ctc: '7.5 – 11 LPA', process: 'Aptitude + Embedded C MCQ + Technical + HR', url: 'https://www.bosch.in/careers/' },
  { id: 'cmp-6', name: 'Tata Elxsi', category: 'Embedded Product & EV Design', location: 'Bengaluru, Karnataka', branches: ['ECE', 'EEE', 'CSE', 'ME'], ctc: '7.0 – 10.5 LPA', process: 'Aptitude + Domain Test + Panel Interview', url: 'https://www.tataelxsi.com/careers' }
];

const INTERNSHIPS = [
  { id: 'int-1', title: 'Embedded Systems & IoT Firmware Intern', company: 'Bosch Global Software', domain: 'Core ECE/Embedded', branches: ['ECE', 'EEE'], mode: 'Hybrid', location: 'Bengaluru', stipend: '₹25,000/mo', deadline: '29 Dec 2026', skills: ['Embedded C', 'ARM Cortex-M', 'UART/SPI/I2C'], url: 'https://internship.aicte-india.org/' },
  { id: 'int-2', title: 'VLSI RTL Design & Verification Intern', company: 'Texas Instruments India', domain: 'Core ECE/Embedded', branches: ['ECE', 'EEE'], mode: 'On-site', location: 'Bengaluru', stipend: '₹35,000/mo', deadline: '28 Dec 2026', skills: ['Verilog', 'SystemVerilog', 'Digital Logic'], url: 'https://careers.ti.com/' },
  { id: 'int-3', title: 'Full-Stack Web & Cloud Intern', company: 'Infosys Springboard', domain: 'Software & Web', branches: ['CSE', 'ISE', 'ECE', 'EEE'], mode: 'Remote', location: 'Remote (India)', stipend: '₹15,000/mo', deadline: '31 Dec 2026', skills: ['HTML/CSS/JS', 'React', 'SQL'], url: 'https://internship.aicte-india.org/' },
  { id: 'int-4', title: 'EV Powertrain & BMS Intern', company: 'Tata Elxsi', domain: 'Core EEE/EV', branches: ['EEE', 'ECE', 'ME'], mode: 'On-site', location: 'Bengaluru / Mysuru', stipend: '₹22,000/mo', deadline: '14 Jan 2027', skills: ['MATLAB', 'BMS', 'Power Electronics'], url: 'https://www.tataelxsi.com/careers' },
  { id: 'int-5', title: 'CAD Mechanical Design Intern', company: 'L&T Technology Services', domain: 'Core ME/CAD', branches: ['ME', 'CE'], mode: 'On-site', location: 'Mysuru', stipend: '₹18,000/mo', deadline: '10 Jan 2027', skills: ['SolidWorks', 'AutoCAD', 'ANSYS'], url: 'https://www.ltts.com/careers' },
  { id: 'int-6', title: 'AI & Data Analytics Intern', company: 'Wipro AI Labs', domain: 'AI & Data Science', branches: ['CSE', 'ISE', 'ECE'], mode: 'Remote', location: 'Remote (India)', stipend: '₹20,000/mo', deadline: '12 Jan 2027', skills: ['Python', 'Pandas', 'SQL'], url: 'https://internship.aicte-india.org/' }
];

const PLACEMENTS = [
  { id: 'plc-1', role: 'Graduate Engineer Trainee', company: 'Bharat Electronics (BEL)', type: 'Government Job', branches: ['ECE', 'EEE', 'CSE', 'ME'], location: 'Bengaluru / Pan-India', ctc: '12.5 LPA', deadline: '27 Dec 2026', url: 'https://bel-india.in/careers/' },
  { id: 'plc-2', role: 'Software Engineer', company: 'Palo Alto Networks', type: 'Off-Campus Drive', branches: ['CSE', 'ECE', 'EEE'], location: 'Bengaluru', ctc: '18 – 26 LPA', deadline: '28 Dec 2026', url: 'https://jobs.paloaltonetworks.com/' },
  { id: 'plc-3', role: 'Scientist B', company: 'DRDO', type: 'Government Job', branches: ['ECE', 'CSE', 'EEE', 'ME', 'CE'], location: 'Pan-India', ctc: '11 – 14 LPA', deadline: '30 Dec 2026', url: 'https://www.drdo.gov.in/careers' },
  { id: 'plc-4', role: 'System Engineer (TCS NQT)', company: 'Tata Consultancy Services', type: 'Off-Campus Drive', branches: ['CSE', 'ECE', 'EEE', 'ME', 'CE'], location: 'Pan-India', ctc: '7.0 – 9.0 LPA', deadline: '05 Jan 2027', url: 'https://www.tcs.com/careers' },
  { id: 'plc-5', role: 'Electrical & EV Automation Engineer', company: 'ABB India', type: 'Core Placement', branches: ['EEE', 'ECE'], location: 'Bengaluru', ctc: '9.2 LPA', deadline: '16 Jan 2027', url: 'https://global.abb/group/en/careers' }
];

const SCHOLARSHIPS = [
  { id: 'sch-1', title: 'Karnataka State Post-Matric Scholarship (SSP)', provider: 'Dept. of e-Governance, Govt. of Karnataka', amount: '100% Tuition Fee Reimbursement + Maintenance', eligibility: 'Karnataka domicile B.E./B.Tech students (SC/ST/OBC/Minority/EWS)', deadline: '31 Dec 2026', url: 'https://ssp.postmatric.karnataka.gov.in/' },
  { id: 'sch-2', title: 'AICTE Pragati Scholarship for Girl Students', provider: 'AICTE, Govt. of India', amount: '₹50,000 per annum', eligibility: 'Girl students in AICTE-approved B.E./B.Tech (Income < ₹8 Lakh/yr)', deadline: '27 Dec 2026', url: 'https://scholarships.gov.in/' },
  { id: 'sch-3', title: 'AICTE Saksham Scholarship Scheme', provider: 'AICTE, Govt. of India', amount: '₹50,000 per annum', eligibility: 'Specially-abled students (>=40% disability) in B.E./B.Tech', deadline: '27 Dec 2026', url: 'https://scholarships.gov.in/' },
  { id: 'sch-4', title: 'Foundation For Excellence (FFE) Grant', provider: 'FFE India Trust', amount: '₹45,000 / year + Mentorship', eligibility: 'Meritorious B.E./B.Tech students (Income < ₹3 Lakh/yr)', deadline: '15 Jan 2027', url: 'https://ffe.org/' }
];

const COURSES = [
  { title: 'Digital Signal Processing', provider: 'NPTEL — IIT Madras', branch: 'ECE / EEE', duration: '12 Weeks', fee: 'Free Learning', url: 'https://nptel.ac.in/' },
  { title: 'Embedded Systems Design with ARM', provider: 'NPTEL — IIT Kharagpur', branch: 'ECE / EEE', duration: '8 Weeks', fee: 'Free Learning', url: 'https://nptel.ac.in/' },
  { title: 'Programming, DSA using Python', provider: 'NPTEL — CMI', branch: 'All Branches', duration: '8 Weeks', fee: 'Free Learning', url: 'https://nptel.ac.in/' },
  { title: 'Electric Vehicles & Powertrain Control', provider: 'NPTEL — IIT Delhi', branch: 'EEE / ECE / ME', duration: '12 Weeks', fee: 'Free Learning', url: 'https://nptel.ac.in/' }
];

const GATE_DATA = {
  ECE: {
    title: 'Electronics & Communication Engineering (EC)',
    pattern: 'General Aptitude (15 Marks) + Engineering Math (13 Marks) + Core ECE (72 Marks) = 100 Marks',
    subjects: [
      { name: 'Network Theory & Signals and Systems', weight: '18–20%', topics: 'Node/Mesh, Thevenin/Norton, Laplace, Fourier & Z-Transforms, LTI Systems' },
      { name: 'Electronic Devices & Analog Circuits', weight: '16–18%', topics: 'PN Junction, BJT/MOSFET Amplifiers, Op-Amps, Oscillators' },
      { name: 'Digital Circuits & Microprocessors', weight: '10–12%', topics: 'Boolean Algebra, K-Maps, Counters, FSM, 8085' },
      { name: 'Control Systems & Communications', weight: '18–20%', topics: 'Routh-Hurwitz, Bode/Nyquist, AM/FM, PCM, BPSK/QPSK' },
      { name: 'Electromagnetics (EMFT)', weight: '8–10%', topics: 'Maxwell Equations, Transmission Lines, Waveguides, Antennas' }
    ]
  },
  CSE: {
    title: 'Computer Science & IT (CS)',
    pattern: 'General Aptitude (15 Marks) + Discrete & Engg. Math (13 Marks) + Core CSE (72 Marks) = 100 Marks',
    subjects: [
      { name: 'Programming, DSA & Algorithms', weight: '20–22%', topics: 'C Pointers, Trees, Graphs, Sorting, Greedy & DP' },
      { name: 'Operating Systems & DBMS', weight: '16–18%', topics: 'CPU Scheduling, Deadlocks, Paging, SQL, Normalization' },
      { name: 'Computer Networks & COA', weight: '15–17%', topics: 'TCP/IP, Routing, Pipelining, Cache Hierarchy' },
      { name: 'Theory of Computation & Compilers', weight: '12–14%', topics: 'Finite Automata, CFG, PDA, Parsing' }
    ]
  },
  EEE: {
    title: 'Electrical Engineering (EE)',
    pattern: 'General Aptitude (15 Marks) + Engineering Math (13 Marks) + Core EEE (72 Marks) = 100 Marks',
    subjects: [
      { name: 'Electric Circuits & EM Fields', weight: '16–18%', topics: '3-Phase Systems, Resonance, Two-Port Networks' },
      { name: 'Electrical Machines & Power Systems', weight: '22–25%', topics: 'Transformers, DC/Induction/Sync Machines, Load Flow' },
      { name: 'Power Electronics & Control', weight: '18–20%', topics: 'Choppers, Inverters, Rectifiers, Root Locus' }
    ]
  },
  ME: {
    title: 'Mechanical Engineering (ME)',
    pattern: 'General Aptitude (15 Marks) + Engineering Math (13 Marks) + Core ME (72 Marks) = 100 Marks',
    subjects: [
      { name: 'Applied Mechanics & Design', weight: '22–25%', topics: 'SOM, Theory of Machines, Vibrations, Gears' },
      { name: 'Fluid & Thermal Sciences', weight: '25–28%', topics: 'Thermodynamics, Heat Transfer, Fluid Dynamics' },
      { name: 'Manufacturing & Industrial', weight: '18–20%', topics: 'Casting, Machining, Metrology, OR' }
    ]
  },
  CE: {
    title: 'Civil Engineering (CE)',
    pattern: 'General Aptitude (15 Marks) + Engineering Math (13 Marks) + Core CE (72 Marks) = 100 Marks',
    subjects: [
      { name: 'Structural Engineering', weight: '22–25%', topics: 'Solid Mechanics, Structural Analysis, Concrete/Steel' },
      { name: 'Geotechnical & Water Resources', weight: '22–25%', topics: 'Soil Mechanics, Foundations, Hydrology' },
      { name: 'Environmental & Transportation', weight: '18–20%', topics: 'Water Treatment, Highway Design, Surveying' }
    ]
  }
};

const APTITUDE_QUESTIONS = [
  { id: 'q-1', cat: 'Quantitative', q: 'A train 150 m long passes a pole in 15 s and crosses another train of same length moving opposite in 12 s. Speed of second train?', opts: ['45 km/h', '54 km/h', '60 km/h', '72 km/h'], ans: 1, shortcut: 'Relative Speed = (L1 + L2) / Time', exp: '1st train speed = 150/15 = 10 m/s. Relative speed = 300/12 = 25 m/s. 2nd train = 15 m/s = 15 × 18/5 = 54 km/h.' },
  { id: 'q-2', cat: 'Quantitative', q: 'If the price of a sensor increases by 25%, by what % must consumption drop to keep total cost unchanged?', opts: ['15%', '20%', '25%', '30%'], ans: 1, shortcut: '[R / (100 + R)] × 100', exp: '[25 / 125] × 100 = 20%.' },
  { id: 'q-3', cat: 'Quantitative', q: 'A completes a PCB design in 12 days and B in 18 days. Together they take:', opts: ['6.4 days', '7.2 days', '8.0 days', '9.0 days'], ans: 1, shortcut: '(A × B) / (A + B)', exp: '(12 × 18) / (12 + 18) = 216 / 30 = 7.2 days.' },
  { id: 'q-4', cat: 'Logical', q: 'Find the next number: 3, 8, 18, 38, 78, ?', opts: ['148', '156', '158', '162'], ans: 2, shortcut: '(Prev × 2) + 2', exp: '78 × 2 + 2 = 158.' },
  { id: 'q-5', cat: 'Logical', q: 'If GATE is coded as HBUF, how is LOGIC coded?', opts: ['MPHJD', 'MPHID', 'NPHJD', 'MPHKD'], ans: 0, shortcut: 'Each letter +1 shift', exp: 'L→M, O→P, G→H, I→J, C→D = MPHJD.' },
  { id: 'q-6', cat: 'Verbal', q: 'Choose the antonym of MITIGATE:', opts: ['Alleviate', 'Aggravate', 'Moderate', 'Pacify'], ans: 1, shortcut: 'Mitigate = reduce; Antonym = worsen', exp: 'Aggravate means to make worse.' },
  { id: 'q-7', cat: 'Data Interpretation', q: 'Out of 200 students, 75% cleared Aptitude and 40% of them cleared Technical. How many cleared Technical?', opts: ['50', '60', '75', '80'], ans: 1, shortcut: '75% of 200 = 150 → 40% of 150', exp: '0.75 × 200 = 150; 0.40 × 150 = 60 students.' }
];

// ================= STATE (LOCAL STORAGE) =================
let student = JSON.parse(localStorage.getItem('cc_student') || 'null');
let bookmarks = JSON.parse(localStorage.getItem('cc_bookmarks') || '[]');
let applied = JSON.parse(localStorage.getItem('cc_applied') || '[]');
let aptAnswers = JSON.parse(localStorage.getItem('cc_apt_answers') || '{}');
let activeGateBranch = 'ECE';
let activeAptCat = 'All';

// ================= NAVIGATION =================
function showPage(pageId) {
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });

  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageId === 'dashboard') renderDashboard();
  if (pageId === 'login') loadLoginForm();
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

function handleHeroSearch(e) {
  e.preventDefault();
  const q = document.getElementById('heroSearchInput').value.trim();
  document.getElementById('intSearch').value = q;
  showPage('internships');
  renderInternships();
}

// ================= BOOKMARKS & APPLIED =================
function toggleBookmark(id) {
  if (bookmarks.includes(id)) bookmarks = bookmarks.filter((x) => x !== id);
  else bookmarks.push(id);
  localStorage.setItem('cc_bookmarks', JSON.stringify(bookmarks));
  renderInternships();
  renderPlacements();
  renderScholarships();
  renderDashboard();
}

function toggleApplied(id) {
  if (applied.includes(id)) applied = applied.filter((x) => x !== id);
  else applied.push(id);
  localStorage.setItem('cc_applied', JSON.stringify(applied));
  renderInternships();
  renderPlacements();
  renderDashboard();
}

// ================= RENDERERS =================
function renderHeroClosing() {
  document.getElementById('heroClosingList').innerHTML = CLOSING_THIS_MONTH.map(
    (item) => `
      <div class="closing-item" onclick="showPage('${item.page}')">
        <div class="date-badge">${item.day}</div>
        <div class="closing-info">
          <strong>${item.title}</strong>
          <span>${item.subtitle}</span>
        </div>
        <span class="closing-date">${item.date}</span>
      </div>
    `
  ).join('');
}

function renderCompanies() {
  const q = (document.getElementById('compSearch')?.value || '').toLowerCase();
  const list = COMPANIES.filter((c) => c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q));
  document.getElementById('companiesGrid').innerHTML = list.map(
    (c) => `
      <div class="card">
        <div>
          <span class="badge indigo">${c.category}</span>
          <h3 style="margin-top:10px;font-size:17px;">${c.name}</h3>
          <p class="muted" style="margin-top:4px;">${c.location} • <strong>${c.ctc}</strong></p>
          <p class="muted" style="margin-top:6px;">${c.process}</p>
          <div class="chip-row" style="margin-top:10px;">${c.branches.map((b) => `<span class="chip">${b}</span>`).join('')}</div>
        </div>
        <div class="card-actions">
          <a href="${c.url}" target="_blank" rel="noreferrer" class="btn-link full" style="margin-left:0;text-align:center;">Official Career Portal ↗</a>
        </div>
      </div>
    `
  ).join('');
}

function renderInternships() {
  const q = (document.getElementById('intSearch')?.value || '').toLowerCase();
  const br = document.getElementById('intBranch')?.value || 'All';
  const md = document.getElementById('intMode')?.value || 'All';
  const list = INTERNSHIPS.filter(
    (i) =>
      (br === 'All' || i.branches.includes(br)) &&
      (md === 'All' || i.mode === md) &&
      (i.title.toLowerCase().includes(q) || i.company.toLowerCase().includes(q) || i.skills.some((s) => s.toLowerCase().includes(q)))
  );
  document.getElementById('internshipsGrid').innerHTML = list.length
    ? list.map(
        (i) => `
          <div class="card">
            <div>
              <div class="card-top">
                <span class="badge">${i.domain}</span>
                <span class="badge gray">${i.mode}</span>
              </div>
              <h3 style="margin-top:10px;">${i.title}</h3>
              <p style="font-size:13.5px;font-weight:600;color:#4f46e5;margin-top:2px;">${i.company} • ${i.location}</p>
              <p class="muted" style="margin-top:4px;">Stipend: <strong>${i.stipend}</strong> • Deadline: <span class="deadline-text">${i.deadline}</span></p>
              <div class="chip-row" style="margin-top:10px;">${i.skills.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
            </div>
            <div class="card-actions">
              <button class="btn-outline-dark ${bookmarks.includes(i.id) ? 'saved' : ''}" onclick="toggleBookmark('${i.id}')">${bookmarks.includes(i.id) ? 'Saved' : 'Save'}</button>
              <button class="btn-outline-dark ${applied.includes(i.id) ? 'applied' : ''}" onclick="toggleApplied('${i.id}')">${applied.includes(i.id) ? 'Applied' : 'Mark Applied'}</button>
              <a href="${i.url}" target="_blank" rel="noreferrer" class="btn-link">Apply ↗</a>
            </div>
          </div>
        `
      ).join('')
    : '<p class="muted">No internships match your search filter.</p>';
}

function renderPlacements() {
  const br = document.getElementById('plcBranch')?.value || 'All';
  const list = PLACEMENTS.filter((p) => br === 'All' || p.branches.includes(br));
  document.getElementById('placementsGrid').innerHTML = list.map(
    (p) => `
      <div class="card">
        <div>
          <div class="card-top">
            <span class="badge green">${p.type}</span>
            <strong style="font-size:14px;">${p.ctc}</strong>
          </div>
          <h3 style="margin-top:10px;">${p.role}</h3>
          <p style="font-size:13.5px;font-weight:600;color:#4f46e5;">${p.company} • ${p.location}</p>
          <p class="muted" style="margin-top:4px;">Branches: ${p.branches.join(', ')} • Deadline: <span class="deadline-text">${p.deadline}</span></p>
        </div>
        <div class="card-actions">
          <button class="btn-outline-dark ${bookmarks.includes(p.id) ? 'saved' : ''}" onclick="toggleBookmark('${p.id}')">${bookmarks.includes(p.id) ? 'Saved' : 'Save'}</button>
          <button class="btn-outline-dark ${applied.includes(p.id) ? 'applied' : ''}" onclick="toggleApplied('${p.id}')">${applied.includes(p.id) ? 'Applied' : 'Mark Applied'}</button>
          <a href="${p.url}" target="_blank" rel="noreferrer" class="btn-link">Apply ↗</a>
        </div>
      </div>
    `
  ).join('');
}

function renderScholarships() {
  document.getElementById('scholarshipsGrid').innerHTML = SCHOLARSHIPS.map(
    (s) => `
      <div class="card">
        <div>
          <div class="card-top">
            <span class="badge amber">Verified Scheme</span>
            <span class="deadline-text" style="font-size:12px;">Closes: ${s.deadline}</span>
          </div>
          <h3 style="margin-top:10px;">${s.title}</h3>
          <p class="muted">${s.provider}</p>
          <p style="font-size:13.5px;margin-top:6px;">Award: <strong>${s.amount}</strong></p>
          <p class="muted" style="margin-top:4px;">${s.eligibility}</p>
        </div>
        <div class="card-actions">
          <button class="btn-outline-dark ${bookmarks.includes(s.id) ? 'saved' : ''}" onclick="toggleBookmark('${s.id}')">${bookmarks.includes(s.id) ? 'Saved' : 'Save Alert'}</button>
          <a href="${s.url}" target="_blank" rel="noreferrer" class="btn-link">Official Portal ↗</a>
        </div>
      </div>
    `
  ).join('');
}

function renderCourses() {
  document.getElementById('coursesGrid').innerHTML = COURSES.map(
    (c) => `
      <div class="card">
        <div>
          <div class="card-top">
            <span class="badge indigo">${c.provider}</span>
            <span class="muted">${c.duration}</span>
          </div>
          <h3 style="margin-top:10px;">${c.title}</h3>
          <p class="muted" style="margin-top:4px;">Branch: <strong>${c.branch}</strong> • ${c.fee}</p>
        </div>
        <div class="card-actions">
          <a href="${c.url}" target="_blank" rel="noreferrer" class="btn-link" style="margin-left:0;">Open Course ↗</a>
        </div>
      </div>
    `
  ).join('');
}

function renderGate() {
  document.getElementById('gateTabs').innerHTML = Object.keys(GATE_DATA)
    .map((b) => `<button class="pill ${activeGateBranch === b ? 'active' : ''}" onclick="activeGateBranch='${b}';renderGate();">${b}</button>`)
    .join('');

  const info = GATE_DATA[activeGateBranch];
  document.getElementById('gateContent').innerHTML = `
    <div class="card" style="background:#eef2ff;border-color:#c7d2fe;margin-bottom:16px;">
      <h2>${info.title}</h2>
      <p style="font-size:13.5px;color:#312e81;">${info.pattern}</p>
    </div>
    <div class="grid-2">
      ${info.subjects
        .map(
          (s) => `
          <div class="card">
            <div class="card-top">
              <strong>${s.name}</strong>
              <span class="badge green">${s.weight}</span>
            </div>
            <p class="muted"><strong>Core Topics:</strong> ${s.topics}</p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderAptitude() {
  const cats = ['All', 'Quantitative', 'Logical', 'Verbal', 'Data Interpretation'];
  document.getElementById('aptCats').innerHTML = cats
    .map((c) => `<button class="pill ${activeAptCat === c ? 'active' : ''}" onclick="activeAptCat='${c}';renderAptitude();">${c}</button>`)
    .join('');

  const correct = APTITUDE_QUESTIONS.filter((q) => aptAnswers[q.id] === q.ans).length;
  const attempted = Object.keys(aptAnswers).length;
  document.getElementById('aptScoreLabel').textContent = `${correct} / ${attempted} Correct`;

  const list = APTITUDE_QUESTIONS.filter((q) => activeAptCat === 'All' || q.cat === activeAptCat);
  document.getElementById('aptitudeList').innerHTML = list
    .map((q, idx) => {
      const chosen = aptAnswers[q.id];
      const done = chosen !== undefined;
      return `
        <div class="card">
          <div class="card-top">
            <span class="badge gray">${q.cat}</span>
            <span class="muted">Question ${idx + 1}</span>
          </div>
          <p style="font-weight:600;margin-top:6px;">${q.q}</p>
          <div class="options-grid">
            ${q.opts
              .map((opt, oi) => {
                let cls = 'opt-btn';
                if (done) {
                  if (oi === q.ans) cls += ' correct';
                  else if (oi === chosen) cls += ' wrong';
                }
                return `<button class="${cls}" onclick="pickAnswer('${q.id}', ${oi})">${String.fromCharCode(65 + oi)}. ${opt}</button>`;
              })
              .join('')}
          </div>
          ${
            done
              ? `<div class="solution-box"><strong>Shortcut:</strong> ${q.shortcut}<br/><strong>Explanation:</strong> ${q.exp}</div>`
              : ''
          }
        </div>
      `;
    })
    .join('');
}

function pickAnswer(qId, oi) {
  aptAnswers[qId] = oi;
  localStorage.setItem('cc_apt_answers', JSON.stringify(aptAnswers));
  renderAptitude();
}

function resetAptitude() {
  aptAnswers = {};
  localStorage.removeItem('cc_apt_answers');
  renderAptitude();
}

// ================= RESUME BUILDER =================
const DEFAULT_RESUME = {
  name: 'Keerthana K M',
  usn: '4PS25EC061',
  email: 'keerthana.ece@example.com',
  phone: '+91 98765 43210',
  loc: 'Mandya, Karnataka',
  obj: 'Electronics & Communication Engineering undergraduate seeking an internship or entry-level opportunity in Embedded Systems, IoT, or Full-Stack Web Development.',
  edu: 'B.E. in Electronics & Communication Engineering — P.E.S. College of Engineering, Mandya (VTU) | 2025 – 2029',
  skills: 'C, Python, Embedded C, Verilog, HTML, CSS, JavaScript, React, SQL, Git',
  proj: 'CareerConnect: Career Guidance & Information Portal — Unified student portal for verified internships, placements, scholarships, GATE prep, aptitude practice, and ATS resume export.',
  cert: 'NPTEL Digital Signal Processing Certification; Embedded Systems & IoT Workshop'
};

function initResume() {
  const saved = JSON.parse(localStorage.getItem('cc_resume') || 'null') || DEFAULT_RESUME;
  document.getElementById('resName').value = saved.name;
  document.getElementById('resUsn').value = saved.usn;
  document.getElementById('resEmail').value = saved.email;
  document.getElementById('resPhone').value = saved.phone;
  document.getElementById('resLoc').value = saved.loc;
  document.getElementById('resObj').value = saved.obj;
  document.getElementById('resEdu').value = saved.edu;
  document.getElementById('resSkills').value = saved.skills;
  document.getElementById('resProj').value = saved.proj;
  document.getElementById('resCert').value = saved.cert;
  updateResume();
}

function updateResume() {
  const data = {
    name: document.getElementById('resName').value,
    usn: document.getElementById('resUsn').value,
    email: document.getElementById('resEmail').value,
    phone: document.getElementById('resPhone').value,
    loc: document.getElementById('resLoc').value,
    obj: document.getElementById('resObj').value,
    edu: document.getElementById('resEdu').value,
    skills: document.getElementById('resSkills').value,
    proj: document.getElementById('resProj').value,
    cert: document.getElementById('resCert').value
  };
  localStorage.setItem('cc_resume', JSON.stringify(data));
  document.getElementById('prevName').textContent = (data.name || 'STUDENT NAME').toUpperCase();
  document.getElementById('prevContact').textContent = `USN: ${data.usn} | ${data.loc} | ${data.phone} | ${data.email}`;
  document.getElementById('prevObj').textContent = data.obj;
  document.getElementById('prevEdu').textContent = data.edu;
  document.getElementById('prevSkills').textContent = data.skills;
  document.getElementById('prevProj').textContent = data.proj;
  document.getElementById('prevCert').textContent = data.cert;
}

// ================= DASHBOARD & LOGIN =================
function renderDashboard() {
  document.getElementById('dashName').textContent = student ? `${student.name} — Dashboard` : 'Student Dashboard';
  document.getElementById('dashSubtitle').textContent = student
    ? `USN: ${student.usn} • Branch: ${student.branch} • ${student.sem} • ${student.college}`
    : 'Save your profile to track bookmarks, applications & aptitude score';

  const catalog = [
    ...INTERNSHIPS.map((i) => ({ id: i.id, title: i.title, org: i.company, type: 'Internship', deadline: i.deadline })),
    ...PLACEMENTS.map((p) => ({ id: p.id, title: p.role, org: p.company, type: 'Placement', deadline: p.deadline })),
    ...SCHOLARSHIPS.map((s) => ({ id: s.id, title: s.title, org: s.provider, type: 'Scholarship', deadline: s.deadline }))
  ];
  const savedItems = catalog.filter((c) => bookmarks.includes(c.id));
  const appliedItems = catalog.filter((c) => applied.includes(c.id));
  const correct = APTITUDE_QUESTIONS.filter((q) => aptAnswers[q.id] === q.ans).length;

  document.getElementById('kpiBookmarks').textContent = savedItems.length;
  document.getElementById('kpiApplied').textContent = appliedItems.length;
  document.getElementById('kpiScore').textContent = `${correct} / ${APTITUDE_QUESTIONS.length}`;

  document.getElementById('savedList').innerHTML = savedItems.length
    ? savedItems.map((x) => `<div class="list-item"><span class="badge indigo">${x.type}</span><div style="font-weight:700;margin-top:4px;">${x.title}</div><div class="muted">${x.org} • ${x.deadline}</div></div>`).join('')
    : '<p class="muted">No saved bookmarks yet.</p>';

  document.getElementById('appliedList').innerHTML = appliedItems.length
    ? appliedItems.map((x) => `<div class="list-item"><span class="badge green">${x.type} • Applied</span><div style="font-weight:700;margin-top:4px;">${x.title}</div><div class="muted">${x.org} • ${x.deadline}</div></div>`).join('')
    : '<p class="muted">No applications tracked yet.</p>';
}

function loadLoginForm() {
  if (student) {
    document.getElementById('loginName').value = student.name;
    document.getElementById('loginUsn').value = student.usn;
    document.getElementById('loginBranch').value = student.branch;
    document.getElementById('loginSem').value = student.sem;
    document.getElementById('loginCollege').value = student.college;
    document.getElementById('logoutBtn').style.display = 'block';
  } else {
    document.getElementById('logoutBtn').style.display = 'none';
  }
}

function saveStudentProfile(e) {
  e.preventDefault();
  student = {
    name: document.getElementById('loginName').value.trim(),
    usn: document.getElementById('loginUsn').value.trim().toUpperCase(),
    branch: document.getElementById('loginBranch').value,
    sem: document.getElementById('loginSem').value.trim(),
    college: document.getElementById('loginCollege').value.trim()
  };
  localStorage.setItem('cc_student', JSON.stringify(student));
  showPage('dashboard');
}

function logoutStudent() {
  student = null;
  localStorage.removeItem('cc_student');
  loadLoginForm();
  renderDashboard();
}

// ================= INIT =================
renderHeroClosing();
renderCompanies();
renderInternships();
renderPlacements();
renderScholarships();
renderCourses();
renderGate();
renderAptitude();
initResume();
renderDashboard();