// =========================================================
// DATA
// =========================================================
const COMPANIES = [
  { name: "ABB India", init: "AI", industry: "Electrical", hq: "Bengaluru, India", depts: ["EEE", "Mechanical"] },
  { name: "AMD", init: "A", industry: "VLSI & Semiconductor", hq: "Santa Clara, USA", depts: ["ECE", "CSE"] },
  { name: "Accenture", init: "A", industry: "Consulting", hq: "Dublin, Ireland", depts: ["CSE", "IT", "MBA"] },
  { name: "Adobe", init: "A", industry: "AI & Machine Learning", hq: "San Jose, USA", depts: ["CSE", "AI & DS"] },
  { name: "Airbus India", init: "AI", industry: "Manufacturing", hq: "Toulouse, France", depts: ["Mechanical", "EEE", "ECE"] },
  { name: "Amazon", init: "A", industry: "Cloud Computing", hq: "Seattle, USA", depts: ["CSE", "IT", "AI & DS"] },
  { name: "Ashok Leyland", init: "AL", industry: "Automotive", hq: "Chennai, India", depts: ["Mechanical", "EEE"] },
  { name: "Bajaj Auto", init: "BA", industry: "Automotive", hq: "Pune, India", depts: ["Mechanical", "EEE"] },
  { name: "Bharat Electronics", init: "BE", industry: "Government & Public Sector", hq: "Bengaluru, India", depts: ["ECE", "EEE", "CSE"] },
  { name: "Boeing India", init: "BI", industry: "Manufacturing", hq: "Bengaluru, India", depts: ["Mechanical", "ECE"] },
  { name: "Bosch India", init: "BI", industry: "Automotive", hq: "Bengaluru, India", depts: ["ECE", "EEE", "CSE"] },
  { name: "Caterpillar India", init: "CI", industry: "Manufacturing", hq: "Chennai, India", depts: ["Mechanical", "EEE"] }
];

const INTERNSHIPS = [
  { id: "i1", role: "STEP Intern", company: "Google", init: "G", loc: "Bengaluru", mode: "Hybrid", deadline: "14 Nov 2026", skills: ["DSA", "C++", "Problem Solving"], stipend: "₹80,000 / month", dept: "CSE", url: "https://careers.google.com" },
  { id: "i2", role: "Technology Consulting Intern", company: "Deloitte India", init: "DI", loc: "Hyderabad", mode: "Hybrid", deadline: "26 Nov 2026", skills: ["SQL", "Excel", "Communication"], stipend: "₹25,000 / month", dept: "CSE", url: "https://www2.deloitte.com" },
  { id: "i3", role: "Product Development Intern", company: "Zoho", init: "Z", loc: "Chennai", mode: "On-site", deadline: "28 Nov 2026", skills: ["JavaScript", "Problem Solving"], stipend: "₹30,000 / month", dept: "CSE", url: "https://www.zoho.com/careers" },
  { id: "i4", role: "Product Engineering Intern", company: "Freshworks", init: "F", loc: "Chennai", mode: "Hybrid", deadline: "29 Nov 2026", skills: ["Ruby", "JavaScript", "SQL"], stipend: "₹30,000 / month", dept: "CSE", url: "https://www.freshworks.com/company/careers" },
  { id: "i5", role: "Explore Intern", company: "Microsoft", init: "M", loc: "Hyderabad", mode: "Hybrid", deadline: "30 Nov 2026", skills: ["C#", "DSA"], stipend: "₹75,000 / month", dept: "CSE", url: "https://careers.microsoft.com" },
  { id: "i6", role: "Embedded Systems Intern", company: "Bosch India", init: "BI", loc: "Bengaluru", mode: "On-site", deadline: "2 Dec 2026", skills: ["C", "MATLAB", "CAN"], stipend: "₹22,000 / month", dept: "ECE", url: "https://www.bosch.in/careers" },
  { id: "i7", role: "Software Engineering Intern", company: "Razorpay", init: "R", loc: "Bengaluru", mode: "Remote", deadline: "3 Dec 2026", skills: ["Java", "REST", "SQL"], stipend: "₹40,000 / month", dept: "CSE", url: "https://razorpay.com/jobs" },
  { id: "i8", role: "Electronics Design Intern", company: "Bharat Electronics", init: "BE", loc: "Bengaluru", mode: "On-site", deadline: "19 Dec 2026", skills: ["Verilog", "C"], stipend: "₹15,000 / month", dept: "ECE", url: "https://bel-india.in" },
  { id: "i9", role: "Controls Engineering Intern", company: "Honeywell", init: "H", loc: "Hyderabad", mode: "On-site", deadline: "11 Dec 2026", skills: ["MATLAB", "C", "Controls"], stipend: "₹28,000 / month", dept: "ECE", url: "https://careers.honeywell.com" }
];

const PLACEMENTS = [
  { id: "p1", role: "Project Engineer", company: "Wipro", init: "W", loc: "Bengaluru", mode: "Hybrid", deadline: "22 Nov 2026", skills: ["Java", "SQL"], ctc: "₹3.5 LPA", type: "Campus", dept: "CSE", url: "https://careers.wipro.com" },
  { id: "p2", role: "Systems Engineer", company: "Infosys", init: "I", loc: "Bengaluru", mode: "On-site", deadline: "24 Nov 2026", skills: ["Java", "SQL", "OOP"], ctc: "₹3.9 LPA", type: "Campus", dept: "CSE", url: "https://www.infosys.com/careers" },
  { id: "p3", role: "Software Development Engineer", company: "Amazon", init: "A", loc: "Hyderabad", mode: "On-site", deadline: "26 Nov 2026", skills: ["Java", "DSA", "System Design"], ctc: "₹19.5 LPA", type: "Off-campus", dept: "CSE", url: "https://www.amazon.jobs" },
  { id: "p4", role: "Member Technical Staff", company: "Zoho", init: "Z", loc: "Chennai", mode: "On-site", deadline: "27 Nov 2026", skills: ["JavaScript", "Java", "SQL"], ctc: "₹6.5 LPA", type: "Off-campus", dept: "CSE", url: "https://www.zoho.com/careers" },
  { id: "p5", role: "Assistant System Engineer", company: "Tata Consultancy Services", init: "TC", loc: "Chennai", mode: "On-site", deadline: "1 Dec 2026", skills: ["C", "SQL", "Communication"], ctc: "₹3.6 LPA", type: "Campus", dept: "ECE", url: "https://www.tcs.com/careers" },
  { id: "p6", role: "Security Engineer", company: "CrowdStrike", init: "C", loc: "Remote", mode: "Remote", deadline: "23 Dec 2026", skills: ["Python", "OS Internals"], ctc: "₹24 LPA", type: "Off-campus", dept: "CSE", url: "https://www.crowdstrike.com/careers" },
  { id: "p7", role: "SDE-1", company: "Swiggy", init: "S", loc: "Bengaluru", mode: "On-site", deadline: "9 Dec 2026", skills: ["Java", "Python", "SQL"], ctc: "₹20 LPA", type: "Off-campus", dept: "CSE", url: "https://careers.swiggy.com" },
  { id: "p8", role: "Software Developer", company: "Zerodha", init: "Z", loc: "Bengaluru", mode: "Remote", deadline: "11 Dec 2026", skills: ["Python", "SQL", "Linux"], ctc: "₹15 LPA", type: "Off-campus", dept: "CSE", url: "https://zerodha.com/careers" },
  { id: "p9", role: "Graduate Engineer Trainee", company: "Bharat Electronics", init: "BE", loc: "Bengaluru", mode: "On-site", deadline: "27 Dec 2026", skills: ["Electronics", "C", "Signals"], ctc: "₹8.4 LPA", type: "Government", dept: "ECE", url: "https://bel-india.in" }
];

const SCHOLARSHIPS = [
  { id: "s1", title: "Karnataka SSP — Post-Matric Scholarship for OBC and Minority Students", provider: "Government of Karnataka — Backward Classes / Minority Welfare", status: "Check portal", active: true, state: "Karnataka", type: "State", amount: "Maintenance allowance as notified", income: "As notified per scheme year", docs: "Caste/Minority cert, Income cert, Aadhaar, Bank passbook", deadline: "Apply via SSP circular", tags: ["Karnataka", "State", "OBC", "Undergraduate", "Need"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s2", title: "Karnataka SSP — Post-Matric Scholarship for SC and ST Students", provider: "Government of Karnataka — Social Welfare Department", status: "Check portal", active: true, state: "Karnataka", type: "State", amount: "Maintenance allowance and fee component", income: "As notified per scheme year", docs: "Caste cert, Income cert, Aadhaar, Bank passbook", deadline: "Window announced yearly", tags: ["Karnataka", "State", "SC", "Undergraduate", "Need"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s3", title: "INSPIRE Scholarship for Higher Education", provider: "Department of Science and Technology, Govt. of India", status: "Active", active: true, state: "All India", type: "Central", amount: "₹80,000 per year", income: "Merit based", docs: "12th Marks card, College bonafide", deadline: "As per DST notice", tags: ["All India", "Central", "Merit"], url: "https://scholarships.gov.in" },
  { id: "s4", title: "PM YASASVI Scholarship", provider: "Ministry of Social Justice, Govt. of India", status: "Expired · 2026-11-25", active: false, state: "All India", type: "Central", amount: "Tuition & hostel allowance", income: "Up to ₹2.5 LPA", docs: "Caste cert, Income cert, Aadhaar", deadline: "25 Nov 2026", tags: ["All India", "Central", "OBC", "Undergraduate"], url: "https://scholarships.gov.in" },
  { id: "s5", title: "Kotak Kanya Scholarship", provider: "Kotak Education Foundation", status: "Expired · 2026-11-27", active: false, state: "All India", type: "Private", amount: "Up to ₹1.5 LPA", income: "Up to ₹6 LPA", docs: "Income proof, Admission letter", deadline: "27 Nov 2026", tags: ["All India", "Private", "Girls", "Undergraduate"], url: "https://kotakeducation.org" }
];

const COURSES = [
  { id: "c1", title: "Financial Management for Engineers", provider: "NPTEL", cat: "Professional Certification", mode: "Online", duration: "8 weeks · Free (exam fee for certificate)", skills: ["Finance", "Accounting", "Valuation"], url: "https://nptel.ac.in" },
  { id: "c2", title: "Java Programming Fundamentals", provider: "Great Learning Academy", cat: "Programming", mode: "Online", duration: "8 hours · Free", skills: ["Java", "OOP"], url: "https://www.mygreatlearning.com" },
  { id: "c3", title: "TCS iON Career Skills Programme", provider: "TCS iON", cat: "Soft Skills", mode: "Online", duration: "Self-paced · Paid", skills: ["Aptitude", "Communication"], url: "https://learning.tcsionhub.in" },
  { id: "c4", title: "ARM Education — Embedded Systems Essentials", provider: "ARM Education", cat: "Embedded Systems", mode: "Online", duration: "Self-paced · Free resources", skills: ["Embedded C", "ARM", "RTOS"], url: "https://www.arm.com/resources/education" },
  { id: "c5", title: "CS50x Introduction to Computer Science", provider: "Harvard University (edX)", cat: "Programming", mode: "Online", duration: "12 weeks · Free to audit", skills: ["C", "Python", "Algorithms"], url: "https://cs50.harvard.edu" },
  { id: "c6", title: "Responsive Web Design", provider: "freeCodeCamp", cat: "Web Development", mode: "Online", duration: "300 hours · Free", skills: ["HTML", "CSS", "Accessibility"], url: "https://www.freecodecamp.org" }
];

const GATE_BRANCHES = [
  { code: "CSE", paper: "GATE CS", name: "Computer Science and Engineering", desc: "Programming, algorithms, systems, theory and databases.", meta: "15 subjects · 78 topics", color: "#2563eb" },
  { code: "ISE", paper: "GATE CS", name: "Information Science and Engineering", desc: "Information systems, data engineering, networking and security.", meta: "14 subjects · 39 topics", color: "#0284c7" },
  { code: "ECE", paper: "GATE EC", name: "Electronics and Communication Engineering", desc: "Circuits, devices, signals, control and communication.", meta: "12 subjects · 56 topics", color: "#7c3aed" },
  { code: "EEE", paper: "GATE EE", name: "Electrical and Electronics Engineering", desc: "Circuits, machines, power systems and power electronics.", meta: "14 subjects · 44 topics", color: "#d97706" },
  { code: "ME", paper: "GATE ME", name: "Mechanical Engineering", desc: "Mechanics, thermofluids, design, manufacturing and industrial.", meta: "19 subjects · 55 topics", color: "#334155" },
  { code: "CE", paper: "GATE CE", name: "Civil Engineering", desc: "Structures, geotech, water, environment and transportation.", meta: "16 subjects · 52 topics", color: "#059669" },
  { code: "CHE", paper: "GATE CH", name: "Chemical Engineering", desc: "Balances, transport, reactions and plant design.", meta: "14 subjects · 42 topics", color: "#e11d48" },
  { code: "IN", paper: "GATE IN", name: "Instrumentation Engineering", desc: "Sensors, measurement, control and electronics.", meta: "14 subjects · 40 topics", color: "#9333ea" },
  { code: "BT", paper: "GATE BT", name: "Biotechnology", desc: "Biochemistry, molecular biology, immunology and bioprocess.", meta: "15 subjects · 45 topics", color: "#65a30d" },
  { code: "AE", paper: "GATE AE", name: "Aerospace Engineering", desc: "Aerodynamics, flight mechanics, structures and propulsion.", meta: "14 subjects · 37 topics", color: "#1d4ed8" },
  { code: "XE", paper: "GATE XE", name: "Engineering Sciences (XE)", desc: "Mathematics, fluids, materials, solids, thermodynamics.", meta: "8 subjects · 20 topics", color: "#6366f1" }
];

const APTITUDE_TESTS = [
  { title: "Company Pattern — TCS NQT Style", cat: "Company Specific", level: "Hard", time: "30 min", qs: "6 questions", tags: ["Percentages", "Averages", "Logical Reasoning", "DI"] },
  { title: "Logical Reasoning — Series & Relations", cat: "Logical Reasoning", level: "Medium", time: "20 min", qs: "5 questions", tags: ["Number Series", "Blood Relations", "Coding-Decoding"] },
  { title: "Quantitative Aptitude — Percentages & Ratios", cat: "Quantitative Aptitude", level: "Easy", time: "15 min", qs: "5 questions", tags: ["Percentages", "Ratios", "Proportions"] },
  { title: "Quantitative Aptitude — Time, Work & Speed", cat: "Quantitative Aptitude", level: "Medium", time: "20 min", qs: "5 questions", tags: ["Time & Work", "Speed & Distance"] },
  { title: "Technical Aptitude — DSA & Programming", cat: "Data Structures & Algorithms", level: "Medium", time: "25 min", qs: "6 questions", tags: ["Complexity", "Data Structures", "Stacks & Queues"] },
  { title: "Verbal Ability — Grammar & Vocabulary", cat: "Verbal Ability", level: "Easy", time: "15 min", qs: "5 questions", tags: ["Synonyms", "Antonyms", "Grammar"] }
];

const FAQS = [
  { cat: "REGISTRATION AND LOGIN", items: [
    ["Do I need an account to browse opportunities?", "No, you can continue as a guest to browse listings, or create a free student account to save bookmarks, track applications, and build your resume."],
    ["How do I create an account?", "Use Continue with Google or fill in your name, email, branch, graduation year, and password on the Create Account tab."]
  ]},
  { cat: "RESUME BUILDER", items: [
    ["Do I have to upload a PDF resume?", "No. You can type your details directly inside CareerConnect and print/export a clean ATS-friendly PDF anytime."],
    ["Can I edit my resume after saving?", "Yes, all edits are saved in your browser's local storage so you can update them whenever needed."]
  ]},
  { cat: "INTERNSHIPS AND PLACEMENTS", items: [
    ["Do applications happen inside CareerConnect?", "No. Every listing links directly to the company's official career portal. Use the Track button to keep records inside My Applications."],
    ["What does Track do?", "It adds the role to your My Applications dashboard so you can track Planning, Applied, and Shortlisted stages."]
  ]}
];

// =========================================================
// STATE
// =========================================================
const state = {
  user: JSON.parse(localStorage.getItem("cc_user") || "null"),
  bookmarks: JSON.parse(localStorage.getItem("cc_bookmarks") || "[]"),
  applications: JSON.parse(localStorage.getItem("cc_applications") || "[]"),
  adminTab: "analytics",
  schFilter: "all",
  resume: JSON.parse(localStorage.getItem("cc_resume") || JSON.stringify({
    name: "Keerthana KM",
    email: "k07960581@gmail.com",
    phone: "+916361961850",
    location: "Mandya",
    linkedin: "https://linkedin.com/in/keerthana-km",
    github: "https://github.com/k07960581-sudo",
    objective: "Motivated Electronics and Communication Engineering student with an interest in technology, innovation, and problem-solving. Eager to strengthen technical skills and contribute to real-world projects.",
    sslc: "Adarsha Vidyalaya R.M.S.A Gundlupet · KSEAB · 2023 · 86%",
    puc: "BGS Girls PU College · PCMB · 2025 · 90%",
    degree: "B.E., ECE · PES College of Engineering, Mandya · 2025–2029",
    skillList: ["C Programming", "Python", "HTML", "CSS", "JavaScript", "SQL", "PostgreSQL", "Arduino", "ESP32"],
    skills: "C Programming, Python, HTML, CSS, JavaScript, SQL, PostgreSQL, Arduino, ESP32",
    projects: "AgroTech — Smart agriculture solution integrating ESP32 sensors with AI recommendations\nCareerConnect — Student career portal with internships, placements, GATE & resume builder",
    experience: "Technical Intern — SunEx Technologies (Docker, PostgreSQL, Linux/WSL)\nTeam Lead — SkillConnect (Curriculum design & web portal integration)",
    certifications: "",
    achievements: "",
    workshops: "",
    languages: "English, Kannada, Hindi"
  }))
};

const WORKSPACE_ROUTES = ["gate", "aptitude", "resume", "applications", "bookmarks", "notifications", "profile", "admin"];

function saveState() {
  localStorage.setItem("cc_bookmarks", JSON.stringify(state.bookmarks));
  localStorage.setItem("cc_applications", JSON.stringify(state.applications));
  localStorage.setItem("cc_resume", JSON.stringify(state.resume));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

// =========================================================
// AUTH
// =========================================================
function initAuth() {
  document.querySelectorAll(".auth-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.authTab;
      document.getElementById("signinForm").classList.toggle("hidden", mode !== "signin");
      document.getElementById("signupForm").classList.toggle("hidden", mode !== "signup");
    });
  });

  document.getElementById("googleAuthBtn").addEventListener("click", () => {
    const email = prompt("Enter your Google email (demo mode):", "student@gmail.com");
    if (!email) return;
    const name = email.split("@")[0];
    state.user = { name, email, branch: "ECE", year: "2029", isAdmin: email === "admin@careerconnect.in", provider: "google" };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
    showToast(`Signed in with Google as ${name}!`);
  });

  document.getElementById("signupForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const branch = document.getElementById("signupBranch").value;
    const year = document.getElementById("signupYear").value;
    state.user = { name, email, branch, year, isAdmin: false };
    state.resume.name = name;
    state.resume.email = email;
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    saveState();
    enterApp("home");
    showToast(`Account created! Welcome, ${name}`);
  });

  document.getElementById("signinForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("signinEmail").value.trim();
    const name = email.split("@")[0];
    state.user = { name, email, branch: "ECE", year: "2029", isAdmin: email === "admin@careerconnect.in" };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
    showToast(`Welcome back, ${name}!`);
  });

  document.getElementById("guestContinueBtn").addEventListener("click", () => {
    state.user = { name: "Guest Student", email: "guest@careerconnect.in", branch: "ECE", year: "2029", isAdmin: false };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
  });

  document.getElementById("logoutBtnSide").addEventListener("click", () => {
    localStorage.removeItem("cc_user");
    state.user = null;
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("authScreen").classList.remove("hidden");
  });
}

function enterApp(initialRoute = "home") {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  const u = state.user || { name: "Student" };
  document.getElementById("userNameLabel").textContent = u.name;
  document.getElementById("userAvatar").textContent = (u.name[0] || "S").toUpperCase();
  navigate(initialRoute);
}

// =========================================================
// ROUTING
// =========================================================
function navigate(route) {
  const r = route.replace("#", "") || "home";
  const isWorkspace = WORKSPACE_ROUTES.includes(r);

  document.getElementById("publicHeader").classList.toggle("hidden", isWorkspace);
  document.getElementById("publicMain").classList.toggle("hidden", isWorkspace);
  document.getElementById("publicFooter").classList.toggle("hidden", isWorkspace);
  document.getElementById("workspaceShell").classList.toggle("hidden", !isWorkspace);

  document.querySelectorAll(".nav-links a").forEach(a => a.classList.toggle("active", a.dataset.route === r));
  document.querySelectorAll(".side-link").forEach(b => b.classList.toggle("active", b.dataset.route === r));

  if (r === "home") renderHome();
  else if (r === "companies") renderCompanies();
  else if (r === "internships") renderInternships();
  else if (r === "placements") renderPlacements();
  else if (r === "scholarships") renderScholarships();
  else if (r === "courses") renderCourses();
  else if (r === "faq") renderFaq();
  else if (r === "contact") renderContact();
  else if (r === "gate") renderGate();
  else if (r === "aptitude") renderAptitude();
  else if (r === "resume") renderResume();
  else if (r === "applications") renderApplications();
  else if (r === "bookmarks") renderBookmarks();
  else if (r === "notifications") renderNotifications();
  else if (r === "profile") renderProfile();
  else if (r === "admin") renderAdmin();

  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const target = e.target.closest("[data-route]");
  if (target) {
    e.preventDefault();
    navigate(target.dataset.route);
  }
  const bm = e.target.closest("[data-bookmark]");
  if (bm) {
    const id = bm.dataset.bookmark;
    const idx = state.bookmarks.indexOf(id);
    if (idx === -1) { state.bookmarks.push(id); bm.classList.add("saved"); bm.textContent = "★"; showToast("Saved to bookmarks"); }
    else { state.bookmarks.splice(idx, 1); bm.classList.remove("saved"); bm.textContent = "☆"; showToast("Removed from bookmarks"); }
    saveState();
  }
  const tr = e.target.closest("[data-track]");
  if (tr) {
    const [title, company] = tr.dataset.track.split("||");
    if (!state.applications.some(a => a.title === title && a.company === company)) {
      state.applications.push({ id: Date.now(), title, company, status: "Planning", date: new Date().toLocaleDateString() });
      saveState();
      showToast(`Tracking "${title}" in My Applications`);
    } else {
      showToast("Already tracking this role");
    }
  }
});

// =========================================================
// PUBLIC PAGES
// =========================================================
function renderHome() {
  document.getElementById("publicMain").innerHTML = `
    <div class="hero-wrap">
      <div class="hero">
        <div>
          <span class="pill-badge">✨ Built for college students</span>
          <h1>Your career starts <span>here</span>, not after graduation.</h1>
          <p>Discover verified internships, placements, scholarships and courses. Build an ATS-friendly resume, prepare for aptitude and GATE, and never miss a deadline again.</p>
          <div class="hero-search">
            <input type="text" id="heroSearchInput" placeholder="Search internships, companies, skills..." />
            <button class="btn btn-primary" data-route="internships">Start exploring</button>
          </div>
          <div class="hero-meta">
            <span>🏢 67 verified companies</span>
            <span>💼 52 live opportunities</span>
            <span>🔔 Deadline reminders</span>
          </div>
        </div>
        <div class="closing-card">
          <div class="closing-head">
            <h3>Closing this month</h3>
            <span class="badge-soft">Updated today</span>
          </div>
          <div class="closing-item">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">27</div><div><strong style="font-size:13.5px">Graduate Engineer Trainee</strong><div class="card-sub">Bharat Electronics · government job</div></div></div>
            <span class="card-sub">27 Dec 2026</span>
          </div>
          <div class="closing-item">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">28</div><div><strong style="font-size:13.5px">Software Engineer</strong><div class="card-sub">Palo Alto Networks · off campus drive</div></div></div>
            <span class="card-sub">28 Dec 2026</span>
          </div>
          <div class="closing-item">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">30</div><div><strong style="font-size:13.5px">Scientist B</strong><div class="card-sub">DRDO · government job</div></div></div>
            <span class="card-sub">30 Dec 2026</span>
          </div>
          <div class="closing-stats">
            <div><strong>67</strong><span>Companies</span></div>
            <div><strong>29</strong><span>Scholarships</span></div>
            <div><strong>26</strong><span>Courses</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="eyebrow">QUICK ACCESS</div>
      <h2 class="section-title">Everything you need, one click away</h2>
      <p class="section-sub" style="margin-bottom:18px">Six workspaces that cover the whole journey from first internship to final placement.</p>
      <div class="grid-3">
        ${[
          ["💼","Internships","Paid, remote and summer roles","internships"],
          ["🎯","Placements","Campus and off-campus drives","placements"],
          ["🛡️","Scholarships","Government and private funding","scholarships"],
          ["📖","Courses","Certifications that get noticed","courses"],
          ["🧠","Aptitude","Timed mock tests and drills","aptitude"],
          ["🎓","GATE Prep","Branch-wise papers and PYQs","gate"]
        ].map(x => `
          <div class="card card-hover quick-card" data-route="${x[3]}">
            <div class="quick-left"><div class="icon-box">${x[0]}</div><div><div class="card-title">${x[1]}</div><div class="card-sub">${x[2]}</div></div></div>
            <span>→</span>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="container">
      <div class="section-head">
        <div><div class="eyebrow">LATEST</div><h2 class="section-title">Fresh internships</h2><p class="section-sub">Roles added and re-verified from official company career pages.</p></div>
        <button class="btn-link" data-route="internships">View all →</button>
      </div>
      <div class="grid-3">${INTERNSHIPS.slice(3,6).map(i => opportunityCard(i, i.stipend)).join("")}</div>
    </div>

    <div class="container">
      <div class="section-head">
        <div><div class="eyebrow">PLACEMENTS</div><h2 class="section-title">Placement &amp; job opportunities</h2><p class="section-sub">Campus recruitment, off-campus drives and government recruitment.</p></div>
        <button class="btn-link" data-route="placements">View all →</button>
      </div>
      <div class="grid-3">${PLACEMENTS.slice(5,8).map(p => opportunityCard(p, p.ctc)).join("")}</div>
    </div>

    <div class="container">
      <div class="grid-2">
        <div>
          <div class="section-head"><div><div class="eyebrow">FUNDING</div><h2 class="section-title">Featured scholarships</h2></div><button class="btn-link" data-route="scholarships">View all →</button></div>
          ${SCHOLARSHIPS.slice(0,3).map(s => `
            <div class="card" style="margin-bottom:12px;flex-direction:row;justify-content:space-between;align-items:center">
              <div class="card-title-row"><div class="icon-box green">🛡️</div><div><div class="card-title" style="font-size:14px">${s.title.slice(0,36)}...</div><div class="card-sub">${s.provider.slice(0,34)}...</div></div></div>
              <span class="price-text" style="font-size:12px">${s.amount}</span>
            </div>
          `).join("")}
        </div>
        <div>
          <div class="section-head"><div><div class="eyebrow">UPSKILL</div><h2 class="section-title">Recommended courses</h2></div><button class="btn-link" data-route="courses">View all →</button></div>
          ${COURSES.slice(0,3).map(c => `
            <div class="card" style="margin-bottom:12px;flex-direction:row;justify-content:space-between;align-items:center">
              <div class="card-title-row"><div class="icon-box">📖</div><div><div class="card-title" style="font-size:14px">${c.title}</div><div class="card-sub">${c.duration}</div></div></div>
              <span class="card-sub" style="font-weight:600">${c.provider}</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="container">
      <div class="section-head">
        <div><div class="eyebrow">COMPANY DIRECTORY</div><h2 class="section-title">Companies hiring students like you</h2><p class="section-sub">Explore 50+ organisations across software, core engineering, finance and government.</p></div>
        <button class="btn-link" data-route="companies">View all →</button>
      </div>
      <div class="grid-5">
        ${COMPANIES.slice(0,10).map(c => `
          <div class="card card-hover" style="align-items:center;text-align:center;padding:18px" data-route="companies">
            <div class="icon-box">${c.init}</div>
            <strong style="font-size:13.5px">${c.name}</strong>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="container">
      <div class="grid-2">
        <div class="banner banner-purple">
          <div class="eyebrow" style="color:#e9d5ff">APTITUDE</div>
          <h2 style="font-size:24px">Practice the tests that get you shortlisted</h2>
          <p>Topic-wise drills and timed mocks in quant, reasoning, verbal and technical aptitude.</p>
          <button class="btn btn-light" data-route="aptitude">Start practising →</button>
        </div>
        <div class="banner banner-dark">
          <div class="eyebrow" style="color:#94a3b8">GATE</div>
          <h2 style="font-size:24px">Branch-wise GATE preparation, organised</h2>
          <p>Subject-wise practice, previous year questions and full-length mocks with detailed solutions.</p>
          <button class="btn btn-light" data-route="gate">Open GATE prep →</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="cta-box">
        <div>
          <h2 class="section-title" style="margin-bottom:10px">Build your ATS-friendly resume</h2>
          <p class="page-subtitle">Create and edit your resume directly inside CareerConnect, discover internships, scholarships and openings, bookmark what matters and track every application in one place.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" data-route="resume">Open Resume Builder</button>
            <button class="btn btn-outline" data-route="profile">Student Profile</button>
          </div>
        </div>
        <div class="grid-2">
          <div class="mini-feature">📄 Resume builder</div>
          <div class="mini-feature">✨ GATE preparation</div>
          <div class="mini-feature">🔔 Deadline alerts</div>
          <div class="mini-feature">📋 Application tracking</div>
        </div>
      </div>
    </div>
  `;
}

function opportunityCard(item, pay) {
  const saved = state.bookmarks.includes(item.id);
  return `
    <div class="card">
      <div class="card-head">
        <div class="card-title-row">
          <div class="icon-box">${item.init}</div>
          <div><div class="card-title">${item.role}</div><div class="card-sub">${item.company}</div></div>
        </div>
        <button class="bookmark-btn ${saved ? 'saved' : ''}" data-bookmark="${item.id}" title="Bookmark">${saved ? '★' : '☆'}</button>
      </div>
      <div class="card-meta">
        <span>📍 ${item.loc}</span>
        <span>🕒 ${item.mode}</span>
        <span>📅 ${item.deadline}</span>
      </div>
      <div class="tags">${item.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="price-text">${pay}</div>
      <div class="card-actions">
        <a href="${item.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Apply officially ↗</a>
        <button class="btn btn-outline btn-sm" data-track="${item.role}||${item.company}">⇄ Track</button>
      </div>
    </div>
  `;
}

function renderCompanies() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">COMPANY DIRECTORY</div>
      <h1 class="page-title">67 verified companies hiring students</h1>
      <p class="page-subtitle">Every profile links to the official careers page. Departments, roles and skills are maintained by the CareerConnect team.</p>
      <div class="filter-bar">
        <div class="filter-row">
          <input type="text" id="compSearch" placeholder="Search by company name..." />
          <select id="compInd">
            <option value="">All industries</option>
            ${[...new Set(COMPANIES.map(c => c.industry))].map(i => `<option value="${i}">${i}</option>`).join("")}
          </select>
        </div>
        <div class="result-count" id="compCount">${COMPANIES.length} results shown</div>
      </div>
      <div class="grid-3" id="compGrid"></div>
    </div>
  `;
  const draw = () => {
    const q = document.getElementById("compSearch").value.toLowerCase();
    const ind = document.getElementById("compInd").value;
    const list = COMPANIES.filter(c => c.name.toLowerCase().includes(q) && (!ind || c.industry === ind));
    document.getElementById("compCount").textContent = `${list.length} results`;
    document.getElementById("compGrid").innerHTML = list.map(c => `
      <div class="card">
        <div class="card-title-row"><div class="icon-box">${c.init}</div><div><div class="card-title">${c.name}</div><div class="card-sub">${c.industry}</div></div></div>
        <p class="card-sub">${c.name} is a ${c.industry.toLowerCase()} organisation headquartered in ${c.hq}.</p>
        <div class="tags">${c.depts.map(d => `<span class="tag tag-purple">${d}</span>`).join("")}</div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-top:auto"><span>📍 ${c.hq}</span><span>→</span></div>
      </div>
    `).join("");
  };
  document.getElementById("compSearch").addEventListener("input", draw);
  document.getElementById("compInd").addEventListener("change", draw);
  draw();
}

function renderInternships() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">INTERNSHIPS</div>
      <h1 class="page-title">Internships that actually hire students</h1>
      <p class="page-subtitle">Filter by department, work mode and location. Every listing opens the company's official application page.</p>
      <div class="filter-bar">
        <div class="filter-row">
          <input type="text" id="intSearch" placeholder="Search internship roles..." />
          <select id="intDept"><option value="">All departments</option><option value="CSE">CSE</option><option value="ECE">ECE</option></select>
          <select id="intMode"><option value="">Any work mode</option><option value="Hybrid">Hybrid</option><option value="On-site">On-site</option><option value="Remote">Remote</option></select>
        </div>
        <div class="result-count" id="intCount"></div>
      </div>
      <div class="grid-3" id="intGrid"></div>
    </div>
  `;
  const draw = () => {
    const q = document.getElementById("intSearch").value.toLowerCase();
    const d = document.getElementById("intDept").value;
    const m = document.getElementById("intMode").value;
    const list = INTERNSHIPS.filter(i => (i.role + i.company).toLowerCase().includes(q) && (!d || i.dept === d) && (!m || i.mode === m));
    document.getElementById("intCount").textContent = `${list.length} results`;
    document.getElementById("intGrid").innerHTML = list.map(i => opportunityCard(i, i.stipend)).join("");
  };
  document.getElementById("intSearch").addEventListener("input", draw);
  document.getElementById("intDept").addEventListener("change", draw);
  document.getElementById("intMode").addEventListener("change", draw);
  draw();
}

function renderPlacements() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">PLACEMENTS &amp; JOBS</div>
      <h1 class="page-title">Placement opportunities across every sector</h1>
      <p class="page-subtitle">Campus drives, off-campus recruitment, full-time roles and government recruitment — all linking to official application pages.</p>
      <div class="filter-bar">
        <div class="filter-row">
          <input type="text" id="plcSearch" placeholder="Search job roles..." />
          <select id="plcType"><option value="">All job types</option><option value="Campus">Campus</option><option value="Off-campus">Off-campus</option><option value="Government">Government</option></select>
          <select id="plcDept"><option value="">All departments</option><option value="CSE">CSE</option><option value="ECE">ECE</option></select>
        </div>
        <div class="result-count" id="plcCount"></div>
      </div>
      <div class="grid-3" id="plcGrid"></div>
    </div>
  `;
  const draw = () => {
    const q = document.getElementById("plcSearch").value.toLowerCase();
    const t = document.getElementById("plcType").value;
    const d = document.getElementById("plcDept").value;
    const list = PLACEMENTS.filter(p => (p.role + p.company).toLowerCase().includes(q) && (!t || p.type === t) && (!d || p.dept === d));
    document.getElementById("plcCount").textContent = `${list.length} results`;
    document.getElementById("plcGrid").innerHTML = list.map(p => opportunityCard(p, p.ctc)).join("");
  };
  document.getElementById("plcSearch").addEventListener("input", draw);
  document.getElementById("plcType").addEventListener("change", draw);
  document.getElementById("plcDept").addEventListener("change", draw);
  draw();
}

function renderScholarships() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">SCHOLARSHIPS</div>
      <h1 class="page-title">Funding built for B.E. and B.Tech students</h1>
      <p class="page-subtitle">Government, state, merit, need and category-based schemes, with Karnataka undergraduate schemes shown first.</p>
      <div class="info-banner">
        <strong>6 active · 20 expired · 2 Karnataka schemes</strong>
        <p>Karnataka UG students normally start with the State Scholarship Portal (SSP) for state post-matric schemes and the National Scholarship Portal (NSP) for central schemes.</p>
        <div class="info-links">
          <a href="https://ssp.postmatric.karnataka.gov.in" target="_blank" class="pill-link">Karnataka SSP ↗</a>
          <a href="https://scholarships.gov.in" target="_blank" class="pill-link">National Scholarship Portal ↗</a>
          <a href="https://www.aicte-india.org" target="_blank" class="pill-link">AICTE Pragati ↗</a>
        </div>
      </div>
      <div class="tab-row">
        <button class="tab-pill ${state.schFilter==='all'?'active':''}" onclick="state.schFilter='all';renderScholarships()">All schemes</button>
        <button class="tab-pill ${state.schFilter==='active'?'active':''}" onclick="state.schFilter='active';renderScholarships()">Active</button>
        <button class="tab-pill ${state.schFilter==='expired'?'active':''}" onclick="state.schFilter='expired';renderScholarships()">Expired</button>
      </div>
      <div class="grid-2">
        ${SCHOLARSHIPS.filter(s => state.schFilter === 'all' || (state.schFilter === 'active' ? s.active : !s.active)).map(s => `
          <div class="card">
            <div class="card-head">
              <div class="card-title-row"><div class="icon-box green">🛡️</div><div><div class="card-title">${s.title}</div><div class="card-sub">${s.provider}</div></div></div>
              <button class="bookmark-btn ${state.bookmarks.includes(s.id)?'saved':''}" data-bookmark="${s.id}">${state.bookmarks.includes(s.id)?'★':'☆'}</button>
            </div>
            <div class="tags">
              <span class="tag ${s.active?'tag-green':'tag-red'}">${s.status}</span>
              ${s.tags.map((t,idx) => `<span class="tag ${idx>=1?'tag-purple':''}">${t}</span>`).join("")}
            </div>
            <div class="grid-2" style="gap:10px;font-size:12.5px">
              <div><div class="card-sub">AMOUNT</div><strong style="color:var(--green)">${s.amount}</strong></div>
              <div><div class="card-sub">INCOME LIMIT</div><span>${s.income}</span></div>
              <div><div class="card-sub">DOCUMENTS</div><span>${s.docs}</span></div>
              <div><div class="card-sub">DEADLINE</div><span>${s.deadline}</span></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
              <span class="card-sub">Checked 7 Nov 2026</span>
              <a href="${s.url}" target="_blank" class="btn btn-primary btn-sm">Official portal ↗</a>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderCourses() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">COURSES &amp; CERTIFICATIONS</div>
      <h1 class="page-title">Learn the skills recruiters screen for</h1>
      <p class="page-subtitle">Free and paid programmes from NPTEL, Coursera, Microsoft Learn, AWS, Cisco and more.</p>
      <div class="grid-3">
        ${COURSES.map(c => `
          <div class="card">
            <div class="card-head">
              <div class="card-title-row"><div class="icon-box">📖</div><div><div class="card-title">${c.title}</div><div class="card-sub">${c.provider}</div></div></div>
              <button class="bookmark-btn ${state.bookmarks.includes(c.id)?'saved':''}" data-bookmark="${c.id}">${state.bookmarks.includes(c.id)?'★':'☆'}</button>
            </div>
            <div class="tags">
              <span class="tag tag-purple">${c.cat}</span>
              <span class="tag tag-purple">${c.mode}</span>
              <span class="tag tag-green">✓ Certificate</span>
            </div>
            <div class="tags">${c.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
            <div class="card-sub">🕒 ${c.duration}</div>
            <a href="${c.url}" target="_blank" class="btn btn-primary btn-sm" style="margin-top:auto">Enrol on official site ↗</a>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderFaq() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container" style="max-width:860px">
      <div class="eyebrow">HELP CENTRE</div>
      <h1 class="page-title">Frequently asked questions</h1>
      <p class="page-subtitle">Everything about accounts, the resume tools, exam prep and tracking your applications.</p>
      ${FAQS.map(group => `
        <div style="margin-bottom:26px">
          <div class="eyebrow" style="margin-bottom:10px">${group.cat}</div>
          ${group.items.map(([q,a]) => `
            <div class="faq-item">
              <button class="faq-q" onclick="this.parentElement.classList.toggle('open')"><span>${q}</span><span>⌄</span></button>
              <div class="faq-a">${a}</div>
            </div>
          `).join("")}
        </div>
      `).join("")}
    </div>
  `;
}

function renderContact() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">CONTACT &amp; FEEDBACK</div>
      <h1 class="page-title">Tell us what needs fixing or what you need next</h1>
      <p class="page-subtitle">Report an expired opportunity, request a company or scholarship, or ask anything about the platform.</p>
      <div class="grid-2" style="align-items:start">
        <form class="card" onsubmit="event.preventDefault();showToast('Message submitted! Thank you for your feedback.');this.reset()">
          <div class="form-row">
            <div class="form-group"><label>Name</label><input required value="${state.user?.name || ''}" /></div>
            <div class="form-group"><label>Email</label><input type="email" required value="${state.user?.email || ''}" /></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Category</label><select><option>General</option><option>Content correction</option><option>Feature request</option></select></div>
            <div class="form-group"><label>Subject</label><input placeholder="Short summary" required /></div>
          </div>
          <div class="form-group"><label>Message</label><textarea rows="5" placeholder="Describe your question or the issue you found..." required></textarea></div>
          <button class="btn btn-primary">Send message</button>
        </form>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="card"><div class="icon-box">💬</div><h3>Content corrections</h3><p class="card-sub">Found an expired deadline or a changed application link? Choose Content correction and include the company name.</p></div>
          <div class="card"><div class="icon-box">✉️</div><h3>Response times</h3><p class="card-sub">Submissions are stored in the feedback queue and reviewed during working days.</p></div>
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// WORKSPACE PAGES
// =========================================================
function renderGate() {
  document.getElementById("workspaceContent").innerHTML = `
    <div class="eyebrow">ENGINEERING LEARNING &amp; GATE PREPARATION</div>
    <h1 class="page-title">Branch-wise curriculum, concept notes and mocks</h1>
    <p class="page-subtitle">Every branch from first year to final year, mapped to its official GATE syllabus with formulas, solved examples and practice tests.</p>
    <div class="grid-4" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">Topics completed</div><strong style="font-size:24px">0</strong><div class="card-sub">of 510 across branches</div></div>
      <div class="card"><div class="card-sub">In progress</div><strong style="font-size:24px">4</strong><div class="card-sub">topics opened</div></div>
      <div class="card"><div class="card-sub">Tests taken</div><strong style="font-size:24px">0</strong><div class="card-sub">quizzes &amp; mocks</div></div>
      <div class="card"><div class="card-sub">Average accuracy</div><strong style="font-size:24px">0%</strong><div class="card-sub">across GATE practice</div></div>
    </div>
    <div class="card" style="margin-bottom:24px">
      <h3>Continue where you left off</h3>
      <div class="grid-3">
        <div style="border:1px solid var(--border);border-radius:10px;padding:12px"><div class="eyebrow">ENGINEERING MATHEMATICS</div><strong>Vector calculus and complex analysis</strong><div class="card-sub">learning · 0/3 concepts ticked</div></div>
        <div style="border:1px solid var(--border);border-radius:10px;padding:12px"><div class="eyebrow">ENGINEERING MATHEMATICS</div><strong>Matrices, eigenvalues and transform methods</strong><div class="card-sub">learning · 0/3 concepts ticked</div></div>
        <div style="border:1px solid var(--border);border-radius:10px;padding:12px"><div class="eyebrow">NETWORKS, SIGNALS &amp; SYSTEMS</div><strong>DC and AC circuit analysis</strong><div class="card-sub">learning · 1/3 concepts ticked</div></div>
      </div>
    </div>
    <h2 style="font-size:20px;margin-bottom:12px">Choose your branch</h2>
    <div class="grid-3" style="margin-bottom:24px">
      ${GATE_BRANCHES.map(b => `
        <div class="card card-hover" onclick="showToast('Opened ${b.code} syllabus')">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div style="background:${b.color};color:#fff;font-weight:700;padding:8px 12px;border-radius:9px;font-size:13px">${b.code}</div>
            <span class="badge-soft">${b.paper}</span>
          </div>
          <div class="card-title">${b.name}</div>
          <div class="card-sub">${b.desc}</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-top:auto"><span>${b.meta}</span><span style="color:var(--primary);font-weight:600">Open →</span></div>
        </div>
      `).join("")}
    </div>
    <div class="grid-2">
      <div class="card"><h3>GATE performance analysis</h3><p class="card-sub">No attempts yet. Take a topic quiz or a full-length mock and your accuracy and progress appear here.</p></div>
      <div class="card">
        <h3>Full-length mock tests</h3>
        ${[["Computer Science & IT","CS · 8 questions"],["Electronics & Communication","EC · 5 questions"],["Electrical Engineering","EE · 4 questions"],["Mechanical Engineering","ME · 4 questions"],["General Aptitude","3 questions"]].map(m => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
            <div><strong style="font-size:13.5px">${m[0]}</strong><div class="card-sub">${m[1]}</div></div>
            <button class="btn btn-primary btn-sm" onclick="showToast('Starting ${m[0]} mock test...')">Start</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderAptitude() {
  document.getElementById("workspaceContent").innerHTML = `
    <div class="grid-3" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">TESTS TAKEN</div><strong style="font-size:26px">0</strong></div>
      <div class="card"><div class="card-sub">AVERAGE ACCURACY</div><strong style="font-size:26px;color:var(--primary)">0%</strong></div>
      <div class="card"><div class="card-sub">BEST SCORE</div><strong style="font-size:26px">—</strong></div>
    </div>
    <div class="grid-2" style="margin-bottom:22px">
      ${APTITUDE_TESTS.map(t => `
        <div class="card">
          <div class="card-title-row"><div class="icon-box">🧠</div><div><div class="card-title">${t.title}</div><div class="card-sub">${t.cat}</div></div></div>
          <div class="tags"><span class="tag tag-purple">${t.level}</span><span class="tag tag-purple">🕒 ${t.time}</span><span class="tag tag-purple">${t.qs}</span></div>
          <div class="tags">${t.tags.map(x => `<span class="tag">${x}</span>`).join("")}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">
            <span class="card-sub">0 attempt(s)</span>
            <button class="btn btn-primary btn-sm" onclick="showToast('Launching ${t.title}...')">Start test →</button>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="card"><h3>Test history</h3><p class="card-sub">No attempts yet. Your scores and weak topics appear here after your first test.</p></div>
  `;
}

function renderResume() {
  const r = state.resume;
  if (!Array.isArray(r.skillList)) {
    r.skillList = (r.skills || "").split(",").map(s => s.trim()).filter(Boolean);
  }

  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head no-print">
      <div>
        <div class="eyebrow">RESUME BUILDER</div>
        <h1 class="page-title">Build your resume inside CareerConnect</h1>
        <p class="card-sub">Describe each experience in your own words — one point per line becomes a clean bullet on the resume.</p>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="tag tag-green">85% complete</span>
        <button class="btn btn-outline btn-sm" onclick="window.print()">↓ PDF</button>
        <button class="btn btn-primary btn-sm" id="saveResumeBtn">Save resume</button>
      </div>
    </div>

    <div class="resume-layout">
      <div class="resume-form-col" style="display:flex;flex-direction:column;gap:16px">
        <div class="card">
          <h3>Personal information</h3>
          <div class="form-row">
            <div class="form-group"><label>Full name</label><input id="rName" value="${r.name || ""}" /></div>
            <div class="form-group"><label>Email</label><input id="rEmail" value="${r.email || ""}" /></div>
            <div class="form-group"><label>Phone</label><input id="rPhone" value="${r.phone || ""}" /></div>
            <div class="form-group"><label>Location</label><input id="rLoc" value="${r.location || ""}" /></div>
            <div class="form-group"><label>LinkedIn</label><input id="rLinked" value="${r.linkedin || ""}" /></div>
            <div class="form-group"><label>GitHub</label><input id="rGit" value="${r.github || ""}" /></div>
          </div>
        </div>

        <div class="card">
          <h3>Career objective</h3>
          <div class="form-group"><textarea id="rObj" rows="3">${r.objective || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Education</h3>
          <div class="form-group"><label>SSLC (Class 10)</label><input id="rSslc" value="${r.sslc || ""}" /></div>
          <div class="form-group"><label>PUC / Diploma (Class 12)</label><input id="rPuc" value="${r.puc || ""}" /></div>
          <div class="form-group"><label>Degree (B.E. / B.Tech)</label><input id="rDeg" value="${r.degree || ""}" /></div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <h3>Technical skills</h3>
              <p class="card-sub">Add one skill name per row. They print as a comma-separated list.</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="addSkillBtn">+ Add skill</button>
          </div>
          <div id="skillsContainer" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>

        <div class="card">
          <h3>Projects (one point per line)</h3>
          <div class="form-group"><textarea id="rProj" rows="4">${r.projects || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Internships &amp; Work experience (one point per line)</h3>
          <div class="form-group"><textarea id="rExp" rows="4">${r.experience || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Certifications (one per line)</h3>
          <div class="form-group"><textarea id="rCerts" rows="3">${r.certifications || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Hackathons &amp; Achievements (one per line)</h3>
          <div class="form-group"><textarea id="rAch" rows="3">${r.achievements || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Workshops, Activities &amp; Training (one per line)</h3>
          <div class="form-group"><textarea id="rWork" rows="3">${r.workshops || ""}</textarea></div>
        </div>

        <div class="card">
          <h3>Languages known</h3>
          <div class="form-group"><input id="rLang" value="${r.languages || ""}" placeholder="e.g. English, Kannada, Hindi" /></div>
        </div>
      </div>

      <div class="resume-preview" id="resumePreview"></div>
    </div>
  `;

  const skillsContainer = document.getElementById("skillsContainer");

  const renderSkillsInputs = () => {
    skillsContainer.innerHTML = r.skillList.length === 0
      ? `<p class="card-sub">No skills added yet. Click "+ Add skill" to add one.</p>`
      : r.skillList.map((skill, idx) => `
          <div style="display:flex;gap:8px;align-items:center">
            <input
              type="text"
              class="skill-name-input"
              data-idx="${idx}"
              value="${skill.replace(/"/g, "&quot;")}"
              placeholder="e.g. Python"
              style="flex:1;padding:10px 12px;border:1px solid var(--border);border-radius:9px;font-size:13.5px"
            />
            <button type="button" class="btn btn-outline btn-sm delete-skill-btn" data-idx="${idx}" title="Delete skill">🗑</button>
          </div>
        `).join("");

    skillsContainer.querySelectorAll(".skill-name-input").forEach(input => {
      input.addEventListener("input", e => {
        r.skillList[Number(e.target.dataset.idx)] = e.target.value;
        r.skills = r.skillList.map(s => s.trim()).filter(Boolean).join(", ");
        updatePreview();
      });
    });

    skillsContainer.querySelectorAll(".delete-skill-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        r.skillList.splice(Number(e.currentTarget.dataset.idx), 1);
        r.skills = r.skillList.map(s => s.trim()).filter(Boolean).join(", ");
        renderSkillsInputs();
        updatePreview();
      });
    });
  };

  const updatePreview = () => {
    r.name = document.getElementById("rName").value;
    r.email = document.getElementById("rEmail").value;
    r.phone = document.getElementById("rPhone").value;
    r.location = document.getElementById("rLoc").value;
    r.linkedin = document.getElementById("rLinked").value;
    r.github = document.getElementById("rGit").value;
    r.objective = document.getElementById("rObj").value;
    r.sslc = document.getElementById("rSslc").value;
    r.puc = document.getElementById("rPuc").value;
    r.degree = document.getElementById("rDeg").value;
    r.projects = document.getElementById("rProj").value;
    r.experience = document.getElementById("rExp").value;
    r.certifications = document.getElementById("rCerts").value;
    r.achievements = document.getElementById("rAch").value;
    r.workshops = document.getElementById("rWork").value;
    r.languages = document.getElementById("rLang").value;

    const cleanSkills = r.skillList.map(s => s.trim()).filter(Boolean).join(", ");
    r.skills = cleanSkills;

    const listHtml = text => (text || "").split("\n").map(l => l.trim()).filter(Boolean).map(l => `<li>${l}</li>`).join("");

    document.getElementById("resumePreview").innerHTML = `
      <h2>${(r.name || "").toUpperCase()}</h2>
      <div class="resume-contact">
        ${[r.email, r.phone, r.location].filter(Boolean).join(" · ")}
        ${r.linkedin || r.github ? `<br/>${[r.linkedin, r.github].filter(Boolean).join(" · ")}` : ""}
      </div>
      ${r.objective ? `<div class="rp-section"><h4>Career Objective</h4><p>${r.objective}</p></div>` : ""}
      <div class="rp-section">
        <h4>Education</h4>
        ${r.degree ? `<p>${r.degree}</p>` : ""}
        ${r.puc ? `<p>${r.puc}</p>` : ""}
        ${r.sslc ? `<p>${r.sslc}</p>` : ""}
      </div>
      ${cleanSkills ? `<div class="rp-section"><h4>Technical Skills</h4><p>${cleanSkills}</p></div>` : ""}
      ${r.projects ? `<div class="rp-section"><h4>Projects</h4><ul>${listHtml(r.projects)}</ul></div>` : ""}
      ${r.experience ? `<div class="rp-section"><h4>Experience &amp; Internships</h4><ul>${listHtml(r.experience)}</ul></div>` : ""}
      ${r.certifications ? `<div class="rp-section"><h4>Certifications</h4><ul>${listHtml(r.certifications)}</ul></div>` : ""}
      ${r.achievements ? `<div class="rp-section"><h4>Hackathons &amp; Achievements</h4><ul>${listHtml(r.achievements)}</ul></div>` : ""}
      ${r.workshops ? `<div class="rp-section"><h4>Workshops &amp; Training</h4><ul>${listHtml(r.workshops)}</ul></div>` : ""}
      ${r.languages ? `<div class="rp-section"><h4>Languages Known</h4><p>${r.languages}</p></div>` : ""}
    `;
  };

  document.getElementById("addSkillBtn").addEventListener("click", () => {
    r.skillList.push("");
    renderSkillsInputs();
    const inputs = skillsContainer.querySelectorAll(".skill-name-input");
    if (inputs.length) inputs[inputs.length - 1].focus();
  });

  document.querySelectorAll(".resume-form-col input:not(.skill-name-input), .resume-form-col textarea").forEach(el => {
    el.addEventListener("input", updatePreview);
  });

  document.getElementById("saveResumeBtn").addEventListener("click", () => {
    saveState();
    showToast("Resume saved!");
  });

  renderSkillsInputs();
  updatePreview();
}

function renderApplications() {
  const apps = state.applications;
  const inProg = apps.filter(a => a.status === "In Progress").length;
  const short = apps.filter(a => a.status === "Shortlisted").length;
  const plan = apps.filter(a => a.status === "Planning").length;
  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY APPLICATIONS</div><h1 class="page-title">Track every application in one place</h1></div>
      <button class="btn btn-primary btn-sm" onclick="state.applications.push({id:Date.now(),title:'Software Engineer Intern',company:'Sample Corp',status:'Planning',date:new Date().toLocaleDateString()});saveState();renderApplications()">+ Add application</button>
    </div>
    <div class="grid-3" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">IN PROGRESS</div><strong style="font-size:26px">${inProg}</strong></div>
      <div class="card"><div class="card-sub">SHORTLISTED</div><strong style="font-size:26px">${short}</strong></div>
      <div class="card"><div class="card-sub">PLANNING</div><strong style="font-size:26px">${plan}</strong></div>
    </div>
    ${apps.length === 0 ? `
      <div class="empty-state"><h3>No applications tracked yet</h3><p>Use Track on any internship or placement, or add an application manually.</p></div>
    ` : `
      <table class="data-table">
        <thead><tr><th>Role</th><th>Company</th><th>Status</th><th>Added</th><th></th></tr></thead>
        <tbody>${apps.map((a,i) => `<tr><td><strong>${a.title}</strong></td><td>${a.company}</td><td><span class="tag tag-purple">${a.status}</span></td><td>${a.date}</td><td><button class="btn-link" onclick="state.applications.splice(${i},1);saveState();renderApplications()">Remove</button></td></tr>`).join("")}</tbody>
      </table>
    `}
  `;
}

function renderBookmarks() {
  const allItems = [...INTERNSHIPS, ...PLACEMENTS, ...SCHOLARSHIPS, ...COURSES];
  const saved = allItems.filter(x => state.bookmarks.includes(x.id));
  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY BOOKMARKS</div><h1 class="page-title">Everything you saved</h1></div>
      <span class="tag tag-purple">${saved.length} saved</span>
    </div>
    ${saved.length === 0 ? `
      <div class="empty-state"><h3>Nothing saved yet</h3><p>Use the bookmark icon on any opportunity, scholarship or course to keep it here.</p><br/><button class="btn btn-primary btn-sm" data-route="internships">Browse internships</button></div>
    ` : `
      <div class="grid-3">${saved.map(item => `
        <div class="card">
          <div class="card-title">${item.role || item.title}</div>
          <div class="card-sub">${item.company || item.provider}</div>
          <button class="btn btn-outline btn-sm" data-bookmark="${item.id}" onclick="setTimeout(renderBookmarks,50)">Remove bookmark</button>
        </div>
      `).join("")}</div>
    `}
  `;
}

function renderNotifications() {
  document.getElementById("workspaceContent").innerHTML = `
    <div class="eyebrow">NOTIFICATIONS</div>
    <h1 class="page-title">Your alerts and reminders</h1>
    <div class="card" style="margin-bottom:20px">
      <h3>Notification preferences</h3>
      <div class="tags">${["Internship","Placement","Job","Scholarship","Course","Aptitude","GATE","Deadline","Announcement"].map(t => `<span class="badge-soft" style="cursor:pointer">${t}</span>`).join("")}</div>
    </div>
    <div class="empty-state"><h3>No notifications here</h3><p>New opportunities matching your department will appear here, along with deadline reminders.</p></div>
  `;
}

function renderProfile() {
  const u = state.user || { name: "Student", email: "", branch: "ECE", year: "2029" };
  document.getElementById("workspaceContent").innerHTML = `
    <div class="eyebrow">STUDENT PROFILE</div>
    <h1 class="page-title">Your academic details</h1>
    <div class="card" style="margin-bottom:18px">
      <h3>Basic details</h3>
      <div class="form-row">
        <div class="form-group"><label>Full name</label><input value="${u.name}" /></div>
        <div class="form-group"><label>Email</label><input value="${u.email}" disabled /></div>
        <div class="form-group"><label>Branch</label><input value="${u.branch || 'ECE'}" /></div>
        <div class="form-group"><label>Graduation year</label><input value="${u.year || '2029'}" /></div>
      </div>
    </div>
    <div class="card">
      <h3>Career preferences</h3>
      <div class="form-group"><label>Career interests</label><input placeholder="Software development, VLSI design" /></div>
      <div class="form-group"><label>Technical skills</label><input value="${(state.resume.skillList || []).join(', ')}" /></div>
      <button class="btn btn-primary btn-sm" style="align-self:flex-start" onclick="showToast('Profile updated!')">Save profile</button>
    </div>
  `;
}

function renderAdmin() {
  const tabs = ["analytics", "companies", "opportunities", "scholarships"];
  let body = "";
  if (state.adminTab === "analytics") {
    body = `
      <div class="grid-4">
        <div class="card"><div class="card-sub">REGISTERED STUDENTS</div><strong style="font-size:24px">1</strong></div>
        <div class="card"><div class="card-sub">COMPANIES</div><strong style="font-size:24px">67</strong></div>
        <div class="card"><div class="card-sub">OPPORTUNITIES</div><strong style="font-size:24px">52</strong></div>
        <div class="card"><div class="card-sub">SCHOLARSHIPS</div><strong style="font-size:24px">29</strong></div>
        <div class="card"><div class="card-sub">APTITUDE ATTEMPTS</div><strong style="font-size:24px">0</strong></div>
        <div class="card"><div class="card-sub">GATE ATTEMPTS</div><strong style="font-size:24px">0</strong></div>
        <div class="card"><div class="card-sub">TRACKED APPLICATIONS</div><strong style="font-size:24px">${state.applications.length}</strong></div>
        <div class="card"><div class="card-sub">SAVED BOOKMARKS</div><strong style="font-size:24px">${state.bookmarks.length}</strong></div>
      </div>
    `;
  } else if (state.adminTab === "companies") {
    body = `<table class="data-table"><thead><tr><th>Company</th><th>Industry</th><th>HQ</th><th>Active</th></tr></thead><tbody>${COMPANIES.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.industry}</td><td>${c.hq}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else if (state.adminTab === "opportunities") {
    body = `<table class="data-table"><thead><tr><th>Role</th><th>Organisation</th><th>Deadline</th><th>Active</th></tr></thead><tbody>${[...INTERNSHIPS,...PLACEMENTS].map(o => `<tr><td><strong>${o.role}</strong></td><td>${o.company}</td><td>${o.deadline}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else {
    body = `<table class="data-table"><thead><tr><th>Scholarship</th><th>Type</th><th>Deadline</th><th>Active</th></tr></thead><tbody>${SCHOLARSHIPS.map(s => `<tr><td><strong>${s.title}</strong></td><td>${s.type}</td><td>${s.deadline}</td><td>${s.active?'Yes':'No'}</td></tr>`).join("")}</tbody></table>`;
  }
  document.getElementById("workspaceContent").innerHTML = `
    <div class="admin-header">
      <div class="admin-header-top">
        <div><div style="font-size:11px;opacity:0.7;letter-spacing:0.08em">ADMIN CONSOLE</div><h1 style="font-size:24px">CareerConnect operations</h1></div>
        <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2)" data-route="home">← Student view</button>
      </div>
      <div class="admin-tabs">
        ${tabs.map(t => `<button class="admin-tab ${state.adminTab===t?'active':''}" onclick="state.adminTab='${t}';renderAdmin()">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}
      </div>
    </div>
    ${body}
  `;
}

// =========================================================
// INIT
// =========================================================
initAuth();
if (state.user) {
  enterApp("home");
}