// =========================================================
// CRISP OUTLINE SVG ICONS (ZERO EMOJIS)
// =========================================================
const ICONS = {
  dashboard: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>`,
  building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  briefcase: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  target: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  brain: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>`,
  cap: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  file: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  list: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  bookmark: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
  bell: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  help: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  msg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  cal: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
};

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
  { id: "s1", title: "Karnataka SSP — Post-Matric Scholarship for OBC and Minority Students", provider: "Government of Karnataka — Backward Classes / Minority Welfare", status: "Check portal", active: true, amount: "Maintenance allowance as notified", income: "As notified per scheme year", docs: "Caste/Minority cert, Income cert, Aadhaar, Bank passbook", deadline: "Apply via SSP circular", tags: ["Karnataka", "State", "OBC", "Undergraduate"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s2", title: "Karnataka SSP — Post-Matric Scholarship for SC and ST Students", provider: "Government of Karnataka — Social Welfare Department", status: "Check portal", active: true, amount: "Maintenance allowance and fee component", income: "As notified per scheme year", docs: "Caste cert, Income cert, Aadhaar, Bank passbook", deadline: "Window announced yearly", tags: ["Karnataka", "State", "SC/ST", "Undergraduate"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s3", title: "INSPIRE Scholarship for Higher Education", provider: "Department of Science and Technology, Govt. of India", status: "Active", active: true, amount: "₹80,000 per year", income: "Merit based", docs: "12th Marks card, College bonafide", deadline: "As per DST notice", tags: ["All India", "Central", "Merit"], url: "https://scholarships.gov.in" },
  { id: "s4", title: "PM YASASVI Scholarship", provider: "Ministry of Social Justice, Govt. of India", status: "Expired · 2026-11-25", active: false, amount: "Tuition & hostel allowance", income: "Up to ₹2.5 LPA", docs: "Caste cert, Income cert, Aadhaar", deadline: "25 Nov 2026", tags: ["All India", "Central", "OBC"], url: "https://scholarships.gov.in" },
  { id: "s5", title: "Kotak Kanya Scholarship", provider: "Kotak Education Foundation", status: "Expired · 2026-11-27", active: false, amount: "Up to ₹1.5 LPA", income: "Up to ₹6 LPA", docs: "Income proof, Admission letter", deadline: "27 Nov 2026", tags: ["All India", "Private", "Girls"], url: "https://kotakeducation.org" }
];

const COURSES = [
  { id: "c1", title: "Financial Management for Engineers", provider: "NPTEL", cat: "Professional Certification", mode: "Online", duration: "8 weeks · Free", skills: ["Finance", "Accounting", "Valuation"], url: "https://nptel.ac.in" },
  { id: "c2", title: "Java Programming Fundamentals", provider: "Great Learning Academy", cat: "Programming", mode: "Online", duration: "8 hours · Free", skills: ["Java", "OOP"], url: "https://www.mygreatlearning.com" },
  { id: "c3", title: "TCS iON Career Skills Programme", provider: "TCS iON", cat: "Soft Skills", mode: "Online", duration: "Self-paced · Paid", skills: ["Aptitude", "Communication"], url: "https://learning.tcsionhub.in" },
  { id: "c4", title: "ARM Education — Embedded Systems Essentials", provider: "ARM Education", cat: "Embedded Systems", mode: "Online", duration: "Self-paced · Free resources", skills: ["Embedded C", "ARM", "RTOS"], url: "https://www.arm.com/resources/education" },
  { id: "c5", title: "CS50x Introduction to Computer Science", provider: "Harvard University (edX)", cat: "Programming", mode: "Online", duration: "12 weeks · Free to audit", skills: ["C", "Python", "Algorithms"], url: "https://cs50.harvard.edu" },
  { id: "c6", title: "Responsive Web Design", provider: "freeCodeCamp", cat: "Web Development", mode: "Online", duration: "300 hours · Free", skills: ["HTML", "CSS", "Accessibility"], url: "https://www.freecodecamp.org" }
];

const GATE_BRANCHES = [
  { code: "CSE", paper: "GATE CS", name: "Computer Science and Engineering", desc: "Programming, algorithms, systems, theory and databases.", meta: "15 subjects · 78 topics", color: "#2563eb", subjects: [
    { name: "Data Structures & Algorithms", topic: "Asymptotic Complexity & Sorting", concept: "Time and space complexity measure how an algorithm scales with input size n. Big-O denotes an upper bound, Omega a lower bound, and Theta a tight bound. Master Theorem solves recurrences of the form T(n) = aT(n/b) + f(n).", formula: "T(n) = aT(n/b) + Theta(n^d)\nCase 1: d < log_b(a) => O(n^(log_b a))\nCase 2: d = log_b(a) => O(n^d log n)\nCase 3: d > log_b(a) => O(n^d)", shortcut: "For nested halving loops (i*=2), count O(log n). For linear inner loops inside halving outer loops, sum the geometric series to get O(n).", example: "Merge Sort: T(n) = 2T(n/2) + O(n). Here a=2, b=2, d=1. Since log_2(2) = 1 = d, complexity is Theta(n log n).", q: "What is the time complexity of T(n) = 2T(n/2) + n?", opts: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], ans: 1, exp: "By Master Theorem Case 2 with a=2, b=2, d=1, T(n) = Theta(n log n)." },
    { name: "Operating Systems", topic: "CPU Scheduling & Deadlocks", concept: "Shortest Job First minimizes average waiting time for non-preemptive scheduling. Deadlock occurs when Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait hold simultaneously.", formula: "Turnaround Time (TAT) = Completion Time - Arrival Time\nWaiting Time (WT) = TAT - Burst Time", shortcut: "Banker's Algorithm quick check: always scan for a process whose Need <= Available first.", example: "If a process arrives at 0, completes at 12, and burst time is 7, TAT = 12 and WT = 5.", q: "Which condition is NOT required for a deadlock?", opts: ["Mutual Exclusion", "Hold and Wait", "Preemption", "Circular Wait"], ans: 2, exp: "Deadlock requires NO Preemption, not Preemption." }
  ]},
  { code: "ISE", paper: "GATE CS", name: "Information Science and Engineering", desc: "Information systems, data engineering, networking and security.", meta: "14 subjects · 39 topics", color: "#0284c7", subjects: [
    { name: "Computer Networks", topic: "IPv4 Subnetting & CIDR", concept: "CIDR notation /k allocates k bits for the network prefix and (32-k) bits for host addresses. Two addresses are reserved for network and broadcast IDs.", formula: "Total IPs = 2^(32 - k)\nUsable Hosts = 2^(32 - k) - 2", shortcut: "Block size = 256 - subnet mask octet value.", example: "For /26, host bits = 6, total IPs = 64, usable hosts = 62.", q: "How many usable host addresses are in a /26 IPv4 subnet?", opts: ["30", "62", "64", "126"], ans: 1, exp: "2^(32-26) - 2 = 64 - 2 = 62 usable hosts." }
  ]},
  { code: "ECE", paper: "GATE EC", name: "Electronics and Communication Engineering", desc: "Circuits, devices, signals, control and communication.", meta: "12 subjects · 56 topics", color: "#7c3aed", subjects: [
    { name: "Networks, Signals & Systems", topic: "DC & AC Circuit Analysis", concept: "KCL expresses conservation of charge at a node; KVL expresses conservation of energy around a loop. For maximum power transfer in AC circuits, load impedance must be the complex conjugate of Thevenin impedance.", formula: "Z_L = Z_th*\nP_max = |V_th|^2 / (8 R_th)", shortcut: "Use nodal analysis when nodes are fewer than meshes; short voltage sources and open current sources to find R_th.", example: "If V_th = 10 V and R_th = 5 ohm, P_max = 100 / (4 * 5) = 5 W (DC).", q: "For maximum power transfer in a DC circuit with R_th = 8 ohm, R_L should be:", opts: ["4 ohm", "8 ohm", "16 ohm", "0 ohm"], ans: 1, exp: "Maximum power transfers when R_L = R_th = 8 ohm." },
    { name: "Digital Circuits", topic: "Counters & Shift Registers", concept: "An n-flip-flop binary counter has 2^n states. A mod-N counter uses ceil(log2(N)) flip-flops. Ripple counters trigger sequentially, causing propagation delay accumulation.", formula: "Number of flip-flops n >= log2(N)\nf_out = f_clk / N", shortcut: "For Mod-5, 2^2 = 4 < 5 <= 8 = 2^3, so 3 flip-flops are required.", example: "Mod-10 (decade) counter needs 4 flip-flops and resets on state 1010.", q: "How many flip-flops are required for a Mod-5 counter?", opts: ["2", "3", "4", "5"], ans: 1, exp: "2^3 = 8 >= 5, so 3 flip-flops are required." }
  ]},
  { code: "EEE", paper: "GATE EE", name: "Electrical and Electronics Engineering", desc: "Circuits, machines, power systems and power electronics.", meta: "14 subjects · 44 topics", color: "#d97706", subjects: [
    { name: "Electrical Machines", topic: "Transformers & Efficiency", concept: "Maximum efficiency in a transformer occurs when copper loss equals core (iron) loss. Core loss is constant at rated voltage and frequency.", formula: "P_cu(max eff) = P_iron\nx = sqrt(P_iron / P_cu_fl)", shortcut: "At half load, copper loss becomes 1/4th of full-load copper loss.", example: "If P_iron = 200 W and P_cu_fl = 800 W, max efficiency occurs at x = sqrt(0.25) = 0.5 (50% load).", q: "Maximum efficiency of a transformer occurs when:", opts: ["Core loss = 0", "Copper loss = Core loss", "Copper loss = 2 * Core loss", "Load is 100%"], ans: 1, exp: "Differentiating efficiency with respect to load gives P_cu = P_iron." }
  ]},
  { code: "ME", paper: "GATE ME", name: "Mechanical Engineering", desc: "Mechanics, thermofluids, design, manufacturing and industrial.", meta: "19 subjects · 55 topics", color: "#334155", subjects: [
    { name: "Thermodynamics", topic: "Carnot Efficiency", concept: "The Carnot cycle sets the theoretical maximum efficiency between a hot reservoir T_H and cold reservoir T_L (both in Kelvin).", formula: "eta = 1 - (T_L / T_H)", shortcut: "Always convert Celsius to Kelvin (+273) before dividing.", example: "For T_H = 600 K and T_L = 300 K, eta = 1 - 0.5 = 50%.", q: "Carnot efficiency for T_H = 800 K and T_L = 200 K is:", opts: ["25%", "50%", "75%", "80%"], ans: 2, exp: "1 - 200/800 = 0.75 = 75%." }
  ]},
  { code: "CE", paper: "GATE CE", name: "Civil Engineering", desc: "Structures, geotech, water, environment and transportation.", meta: "16 subjects · 52 topics", color: "#059669", subjects: [
    { name: "Structural Analysis", topic: "Bending Moment & Shear", concept: "For a simply supported beam of length L with a central point load W, maximum bending moment occurs at the center.", formula: "M_max = W * L / 4", shortcut: "UDL simply supported beam: M_max = wL^2 / 8.", example: "W = 20 kN, L = 4 m => M_max = 20 kN-m.", q: "Max bending moment for a simply supported beam with central load W and span L:", opts: ["WL/2", "WL/4", "WL/8", "WL"], ans: 1, exp: "Reactions are W/2, so at L/2 moment is (W/2)*(L/2) = WL/4." }
  ]},
  { code: "CHE", paper: "GATE CH", name: "Chemical Engineering", desc: "Balances, transport, reactions and plant design.", meta: "14 subjects · 42 topics", color: "#e11d48", subjects: [
    { name: "Reaction Engineering", topic: "First Order Kinetics", concept: "Half-life of a first-order reaction is independent of initial concentration.", formula: "t_1/2 = ln(2) / k = 0.693 / k", shortcut: "After n half-lives, concentration drops to C_0 / 2^n.", example: "If k = 0.693 min^-1, t_1/2 = 1 min.", q: "For a first-order reaction, half-life depends on:", opts: ["Initial concentration", "Rate constant k only", "Pressure only", "Volume only"], ans: 1, exp: "t_1/2 = 0.693 / k, independent of C_0." }
  ]},
  { code: "IN", paper: "GATE IN", name: "Instrumentation Engineering", desc: "Sensors, measurement, control and electronics.", meta: "14 subjects · 40 topics", color: "#9333ea", subjects: [
    { name: "Measurement Systems", topic: "Wheatstone Bridge", concept: "A balanced Wheatstone bridge has zero potential difference between its detector terminals.", formula: "R1 * R4 = R2 * R3", shortcut: "Opposite arm products must be equal at balance.", example: "If R1=100, R2=200, R3=300, then R4=600 ohm.", q: "Condition for balanced Wheatstone bridge is:", opts: ["R1+R2 = R3+R4", "R1*R4 = R2*R3", "R1/R4 = R2/R3", "R1*R2 = R3*R4"], ans: 1, exp: "Cross products of opposite arms are equal." }
  ]},
  { code: "BT", paper: "GATE BT", name: "Biotechnology", desc: "Biochemistry, molecular biology, immunology and bioprocess.", meta: "15 subjects · 45 topics", color: "#65a30d", subjects: [
    { name: "Biochemistry", topic: "Michaelis-Menten Kinetics", concept: "K_m is the substrate concentration at which reaction velocity is half of V_max.", formula: "v = (V_max * [S]) / (K_m + [S])", shortcut: "When [S] = K_m, v = V_max / 2.", example: "Lower K_m means higher affinity for the substrate.", q: "When [S] = K_m, reaction velocity v equals:", opts: ["V_max", "V_max / 2", "2 * V_max", "0"], ans: 1, exp: "Substituting [S]=K_m yields v = V_max/2." }
  ]},
  { code: "AE", paper: "GATE AE", name: "Aerospace Engineering", desc: "Aerodynamics, flight mechanics, structures and propulsion.", meta: "14 subjects · 37 topics", color: "#1d4ed8", subjects: [
    { name: "Aerodynamics", topic: "Bernoulli Equation", concept: "Along a streamline in incompressible, inviscid flow, total pressure remains constant.", formula: "P + 0.5 * rho * V^2 = P_0", shortcut: "Velocity increase always lowers static pressure.", example: "Dynamic pressure q = 0.5 * rho * V^2.", q: "Dynamic pressure in incompressible flow is:", opts: ["rho * V", "0.5 * rho * V^2", "rho * g * h", "P_0 + P"], ans: 1, exp: "q = 0.5 * rho * V^2." }
  ]},
  { code: "XE", paper: "GATE XE", name: "Engineering Sciences (XE)", desc: "Mathematics, fluids, materials, solids, thermodynamics.", meta: "8 subjects · 20 topics", color: "#6366f1", subjects: [
    { name: "Engineering Mathematics", topic: "Eigenvalues of Matrices", concept: "Sum of eigenvalues equals the trace, and product equals the determinant.", formula: "sum(lambda_i) = trace(A)\nprod(lambda_i) = det(A)", shortcut: "Use trace and determinant to eliminate wrong options in 5 seconds.", example: "For [[2,1],[1,2]], trace=4 and det=3, so eigenvalues are 3 and 1.", q: "Product of eigenvalues of a square matrix equals its:", opts: ["Trace", "Rank", "Determinant", "Norm"], ans: 2, exp: "Determinant equals the product of all eigenvalues." }
  ]}
];

const APTITUDE_TESTS = [
  { id: "apt1", title: "Company Pattern — TCS NQT Style", cat: "Company Specific", level: "Hard", timeMin: 5, tags: ["Percentages", "Averages", "Logic"], questions: [
    { q: "If a number is increased by 20% and then decreased by 20%, what is the net change?", opts: ["0%", "4% decrease", "4% increase", "2% decrease"], ans: 1, exp: "Net % change = -20^2 / 100 = -4%." },
    { q: "Average of 5 consecutive numbers is 18. What is the largest number?", opts: ["19", "20", "21", "22"], ans: 1, exp: "Middle (3rd) number is 18, so numbers are 16,17,18,19,20." },
    { q: "Find the next term: 3, 9, 27, 81, ?", opts: ["162", "243", "216", "324"], ans: 1, exp: "Each term is multiplied by 3." },
    { q: "A train 120m long passes a pole in 6 seconds. Speed in km/hr?", opts: ["60", "72", "54", "64"], ans: 1, exp: "Speed = 20 m/s * 18/5 = 72 km/hr." }
  ]},
  { id: "apt2", title: "Logical Reasoning — Series & Relations", cat: "Logical Reasoning", level: "Medium", timeMin: 4, tags: ["Number Series", "Coding-Decoding"], questions: [
    { q: "Pointing to a man, a woman says 'His mother is the only daughter of my mother.' How is the woman related to the man?", opts: ["Sister", "Mother", "Aunt", "Grandmother"], ans: 1, exp: "'Only daughter of my mother' is the woman herself." },
    { q: "If CAT is coded as 24, DOG is coded as 26, then BAT is coded as:", opts: ["23", "22", "24", "25"], ans: 0, exp: "B(2)+A(1)+T(20) = 23." },
    { q: "Complete: 2, 6, 12, 20, 30, ?", opts: ["40", "42", "44", "36"], ans: 1, exp: "Differences are 4,6,8,10,12 => 30+12 = 42." }
  ]},
  { id: "apt3", title: "Quantitative Aptitude — Time, Work & Speed", cat: "Quantitative Aptitude", level: "Medium", timeMin: 4, tags: ["Time & Work", "Speed & Distance"], questions: [
    { q: "A can do a work in 10 days and B in 15 days. Together they finish in:", opts: ["5 days", "6 days", "7.5 days", "8 days"], ans: 1, exp: "(10*15)/(10+15) = 150/25 = 6 days." },
    { q: "If speed becomes 3/4 of usual speed, a person is 20 min late. Usual time?", opts: ["40 min", "60 min", "80 min", "50 min"], ans: 1, exp: "Time becomes 4/3 of usual, so 1/3 T = 20 => T = 60 min." },
    { q: "Ratio of speeds of two cars is 2:3. Ratio of times for same distance:", opts: ["2:3", "3:2", "4:9", "9:4"], ans: 1, exp: "Time is inversely proportional to speed." }
  ]},
  { id: "apt4", title: "Technical Aptitude — DSA & Programming", cat: "Data Structures & Algorithms", level: "Medium", timeMin: 5, tags: ["Complexity", "Stacks", "Queues"], questions: [
    { q: "Which data structure works on LIFO principle?", opts: ["Queue", "Stack", "Linked List", "Heap"], ans: 1, exp: "Stack is Last-In First-Out (LIFO)." },
    { q: "Worst-case time complexity of Binary Search is:", opts: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], ans: 2, exp: "Each step halves the search space." },
    { q: "Inorder traversal of a BST gives elements in:", opts: ["Reverse order", "Sorted ascending order", "Random order", "Level order"], ans: 1, exp: "Left-Root-Right visits BST nodes in ascending order." }
  ]}
];

const FAQS = [
  { cat: "REGISTRATION AND LOGIN", items: [
    ["Do I need an account to browse opportunities?", "No, you can continue as a guest to browse listings, or create a free student account to save bookmarks, track applications, and build your resume."],
    ["How do I create an account?", "Fill in your details on the Create Account tab or click Continue with Google below the divider."]
  ]},
  { cat: "RESUME BUILDER", items: [
    ["Do I have to upload a PDF resume?", "No. You can type your details directly inside CareerConnect and print/export a clean ATS-friendly PDF anytime."],
    ["How are Technical Skills displayed?", "You can add, edit, and delete skill names only, and they appear as a clean comma-separated list on your resume."]
  ]},
  { cat: "INTERNSHIPS AND PLACEMENTS", items: [
    ["Do applications happen inside CareerConnect?", "No. Every listing links directly to the company's official career portal. Use Track to keep records inside My Applications."],
    ["What does Track do?", "It adds the role to My Applications so you can track Planning, Applied, and Shortlisted stages."]
  ]}
];

// =========================================================
// STATE
// =========================================================
const state = {
  user: JSON.parse(localStorage.getItem("cc_user") || "null"),
  bookmarks: JSON.parse(localStorage.getItem("cc_bookmarks") || "[]"),
  applications: JSON.parse(localStorage.getItem("cc_applications") || "[]"),
  completedTopics: JSON.parse(localStorage.getItem("cc_gate_topics") || "[]"),
  gateAttempts: JSON.parse(localStorage.getItem("cc_gate_attempts") || "[]"),
  aptAttempts: JSON.parse(localStorage.getItem("cc_apt_attempts") || "[]"),
  adminTab: "analytics",
  schFilter: "all",
  activeBranch: null,
  activeQuiz: null,
  quizTimer: null,
  resume: JSON.parse(localStorage.getItem("cc_resume") || "{}")
};

const WORKSPACE_ROUTES = ["gate", "aptitude", "resume", "applications", "bookmarks", "notifications", "profile", "admin"];

function saveState() {
  localStorage.setItem("cc_bookmarks", JSON.stringify(state.bookmarks));
  localStorage.setItem("cc_applications", JSON.stringify(state.applications));
  localStorage.setItem("cc_gate_topics", JSON.stringify(state.completedTopics));
  localStorage.setItem("cc_gate_attempts", JSON.stringify(state.gateAttempts));
  localStorage.setItem("cc_apt_attempts", JSON.stringify(state.aptAttempts));
  localStorage.setItem("cc_resume", JSON.stringify(state.resume));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}

// =========================================================
// SIDEBAR & AUTH INIT
// =========================================================
function buildSidebar() {
  document.getElementById("topBellBtn").innerHTML = ICONS.bell;
  document.getElementById("logoutBtnSide").innerHTML = ICONS.logout;
  const groups = [
    ["OVERVIEW", [["gate", ICONS.dashboard, "Dashboard"]]],
    ["OPPORTUNITIES", [["companies", ICONS.building, "Company Directory"], ["internships", ICONS.briefcase, "Internships"], ["placements", ICONS.target, "Placements"]]],
    ["LEARN", [["scholarships", ICONS.shield, "Scholarships"], ["courses", ICONS.book, "Courses"], ["aptitude", ICONS.brain, "Aptitude Prep"], ["gate", ICONS.cap, "GATE Prep"]]],
    ["CAREER", [["resume", ICONS.file, "Resume Builder"], ["applications", ICONS.list, "My Applications"], ["bookmarks", ICONS.bookmark, "My Bookmarks"]]],
    ["ACCOUNT", [["notifications", ICONS.bell, "Notifications"], ["profile", ICONS.user, "Student Profile"], ["faq", ICONS.help, "FAQ"], ["contact", ICONS.msg, "Contact & Feedback"]]],
    ["ADMIN", [["admin", ICONS.shield, "Admin console", true]]]
  ];
  document.getElementById("sidebarNav").innerHTML = groups.map(([label, items]) => `
    <div class="sidebar-section">
      <div class="sidebar-label">${label}</div>
      ${items.map(([route, icon, text, isAdmin]) => `
        <button class="side-link ${isAdmin ? 'admin-link' : ''}" data-route="${route}">${icon}<span>${text}</span></button>
      `).join("")}
    </div>
  `).join("");
}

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
    showToast(`Account created. Welcome, ${name}`);
  });

  document.getElementById("signinForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("signinEmail").value.trim();
    const name = email.split("@")[0];
    state.user = { name, email, branch: "ECE", year: "2029", isAdmin: email === "admin@careerconnect.in" };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
    showToast(`Welcome back, ${name}`);
  });

  document.getElementById("googleAuthBtn").addEventListener("click", () => {
    const email = prompt("Enter your Google email (demo mode):", "student@gmail.com");
    if (!email) return;
    const name = email.split("@")[0];
    state.user = { name, email, branch: "ECE", year: "2029", isAdmin: email === "admin@careerconnect.in" };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
    showToast(`Signed in with Google as ${name}`);
  });

  document.getElementById("guestContinueBtn").addEventListener("click", () => {
    state.user = { name: "Guest Student", email: "guest@careerconnect.in", branch: "ECE", year: "2029", isAdmin: false };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    enterApp("home");
  });

  document.getElementById("logoutBtnSide").addEventListener("click", () => {
    clearInterval(state.quizTimer);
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
  clearInterval(state.quizTimer);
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
  else if (r === "gate") { state.activeBranch = null; renderGate(); }
  else if (r === "aptitude") { state.activeQuiz = null; renderAptitude(); }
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
  if (target) { e.preventDefault(); navigate(target.dataset.route); }
  const bm = e.target.closest("[data-bookmark]");
  if (bm) {
    const id = bm.dataset.bookmark;
    const idx = state.bookmarks.indexOf(id);
    if (idx === -1) { state.bookmarks.push(id); bm.classList.add("saved"); showToast("Saved to bookmarks"); }
    else { state.bookmarks.splice(idx, 1); bm.classList.remove("saved"); showToast("Removed from bookmarks"); }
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
          <span class="pill-badge">${ICONS.sparkle} Built for college students</span>
          <h1>Your career starts <span>here</span>, not after graduation.</h1>
          <p>Discover verified internships, placements, scholarships and courses. Build an ATS-friendly resume, prepare for aptitude and GATE, and never miss a deadline again.</p>
          <div class="hero-search">
            <div class="search-input-wrap">
              ${ICONS.search}
              <input type="text" placeholder="Search internships, companies, skills..." />
            </div>
            <button class="btn btn-primary" data-route="internships">Start exploring</button>
          </div>
          <div class="hero-meta">
            <span>${ICONS.building} 67 verified companies</span>
            <span>${ICONS.briefcase} 52 live opportunities</span>
            <span>${ICONS.bell} Deadline reminders</span>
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
          [ICONS.briefcase,"Internships","Paid, remote and summer roles","internships"],
          [ICONS.target,"Placements","Campus and off-campus drives","placements"],
          [ICONS.shield,"Scholarships","Government and private funding","scholarships"],
          [ICONS.book,"Courses","Certifications that get noticed","courses"],
          [ICONS.brain,"Aptitude","Timed mock tests and drills","aptitude"],
          [ICONS.cap,"GATE Prep","Branch-wise papers and PYQs","gate"]
        ].map(x => `
          <div class="card card-hover quick-card" data-route="${x[3]}">
            <div class="quick-left"><div class="icon-box">${x[0]}</div><div><div class="card-title">${x[1]}</div><div class="card-sub">${x[2]}</div></div></div>
            ${ICONS.arrow}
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
              <div class="card-title-row"><div class="icon-box green">${ICONS.shield}</div><div><div class="card-title" style="font-size:14px">${s.title.slice(0,38)}...</div><div class="card-sub">${s.provider.slice(0,34)}...</div></div></div>
              <span class="price-text" style="font-size:12px">${s.amount}</span>
            </div>
          `).join("")}
        </div>
        <div>
          <div class="section-head"><div><div class="eyebrow">UPSKILL</div><h2 class="section-title">Recommended courses</h2></div><button class="btn-link" data-route="courses">View all →</button></div>
          ${COURSES.slice(0,3).map(c => `
            <div class="card" style="margin-bottom:12px;flex-direction:row;justify-content:space-between;align-items:center">
              <div class="card-title-row"><div class="icon-box">${ICONS.book}</div><div><div class="card-title" style="font-size:14px">${c.title}</div><div class="card-sub">${c.duration}</div></div></div>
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
          <p>Subject-wise concepts, formulas, shortcuts, solved examples and interactive practice tests.</p>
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
          <div class="mini-feature">${ICONS.file} Resume builder</div>
          <div class="mini-feature">${ICONS.cap} GATE preparation</div>
          <div class="mini-feature">${ICONS.bell} Deadline alerts</div>
          <div class="mini-feature">${ICONS.list} Application tracking</div>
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
        <button class="bookmark-btn ${saved ? 'saved' : ''}" data-bookmark="${item.id}" title="Bookmark">${ICONS.bookmark}</button>
      </div>
      <div class="card-meta">
        <span>${ICONS.pin} ${item.loc}</span>
        <span>${ICONS.clock} ${item.mode}</span>
        <span>${ICONS.cal} ${item.deadline}</span>
      </div>
      <div class="tags">${item.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
      <div class="price-text">${pay}</div>
      <div class="card-actions">
        <a href="${item.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Apply officially ↗</a>
        <button class="btn btn-outline btn-sm" data-track="${item.role}||${item.company}">Track</button>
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
        <div class="result-count" id="compCount"></div>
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
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-top:auto"><span>${ICONS.pin} ${c.hq}</span>${ICONS.arrow}</div>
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
              <div class="card-title-row"><div class="icon-box green">${ICONS.shield}</div><div><div class="card-title">${s.title}</div><div class="card-sub">${s.provider}</div></div></div>
              <button class="bookmark-btn ${state.bookmarks.includes(s.id)?'saved':''}" data-bookmark="${s.id}">${ICONS.bookmark}</button>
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
              <div class="card-title-row"><div class="icon-box">${ICONS.book}</div><div><div class="card-title">${c.title}</div><div class="card-sub">${c.provider}</div></div></div>
              <button class="bookmark-btn ${state.bookmarks.includes(c.id)?'saved':''}" data-bookmark="${c.id}">${ICONS.bookmark}</button>
            </div>
            <div class="tags"><span class="tag tag-purple">${c.cat}</span><span class="tag tag-blue">${c.mode}</span><span class="tag tag-green">Certificate</span></div>
            <div class="tags">${c.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
            <div class="card-sub">${ICONS.clock} ${c.duration}</div>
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
              <button class="faq-q" onclick="this.parentElement.classList.toggle('open')"><span>${q}</span><span>+</span></button>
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
        <form class="card" onsubmit="event.preventDefault();showToast('Message submitted. Thank you for your feedback.');this.reset()">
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
          <div class="card"><div class="icon-box">${ICONS.msg}</div><h3>Content corrections</h3><p class="card-sub">Found an expired deadline or a changed application link? Choose Content correction and include the company name.</p></div>
          <div class="card"><div class="icon-box">${ICONS.bell}</div><h3>Response times</h3><p class="card-sub">Submissions are stored in the feedback queue and reviewed during working days.</p></div>
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// GATE PREPARATION
// =========================================================
function renderGate() {
  const container = document.getElementById("workspaceContent");
  if (state.activeBranch) {
    const b = GATE_BRANCHES.find(x => x.code === state.activeBranch);
    container.innerHTML = `
      <div class="section-head">
        <div>
          <button class="btn-link" onclick="state.activeBranch=null;renderGate()" style="margin-bottom:6px">← Back to all branches</button>
          <h1 class="page-title">${b.code} — ${b.name}</h1>
          <p class="card-sub">${b.paper} · ${b.meta} · Concepts, formulas, shortcuts, solved examples and practice questions</p>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px">
        ${b.subjects.map((sub, si) => {
          const tid = `${b.code}-${si}`;
          const done = state.completedTopics.includes(tid);
          return `
            <div class="card">
              <div class="card-head">
                <div>
                  <div class="eyebrow">${sub.name}</div>
                  <h3 style="font-size:18px">${sub.topic}</h3>
                </div>
                <button class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-sm" onclick="toggleGateTopic('${tid}')">
                  ${done ? 'Completed' : 'Mark complete'}
                </button>
              </div>
              <div class="concept-box"><strong>Concept:</strong> ${sub.concept}</div>
              <div class="formula-box"><strong>Key Formula:</strong><br/>${sub.formula.replace(/\n/g, "<br/>")}</div>
              <div class="concept-box" style="background:#fefce8;border-color:#fde68a"><strong>Shortcut:</strong> ${sub.shortcut}</div>
              <div class="concept-box"><strong>Solved Example:</strong> ${sub.example}</div>
              <div style="border-top:1px solid var(--border);padding-top:12px">
                <strong style="font-size:14px">Practice Question:</strong>
                <p style="margin:6px 0 10px;font-size:14px">${sub.q}</p>
                <div class="grid-2" style="gap:8px">
                  ${sub.opts.map((opt, oi) => `
                    <button class="quiz-option" onclick="checkGateQ('${b.code}', ${si}, ${oi}, this)">${String.fromCharCode(65+oi)}. ${opt}</button>
                  `).join("")}
                </div>
                <div id="gate-exp-${b.code}-${si}" class="card-sub" style="margin-top:8px"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    return;
  }

  const testsTaken = state.gateAttempts.length;
  const avgAcc = testsTaken
    ? Math.round(state.gateAttempts.reduce((sum, a) => sum + a.acc, 0) / testsTaken)
    : 0;

  container.innerHTML = `
    <div class="eyebrow">ENGINEERING LEARNING &amp; GATE PREPARATION</div>
    <h1 class="page-title">Branch-wise curriculum, concept notes and mocks</h1>
    <p class="page-subtitle">Every branch from first year to final year, mapped to its official GATE syllabus — Branch → Subject → Unit → Topic → Concept, with formulas, shortcuts, solved examples, PYQ-style questions and practice tests.</p>
    <div class="grid-4" style="margin-bottom:22px">
      <div class="card kpi-card"><div class="kpi-top">${ICONS.check}</div><div class="kpi-val">${state.completedTopics.length}</div><strong>Topics completed</strong><span class="card-sub">of 510 across all branches</span></div>
      <div class="card kpi-card"><div class="kpi-top">${ICONS.book}</div><div class="kpi-val">4</div><strong>In progress</strong><span class="card-sub">topics you have opened</span></div>
      <div class="card kpi-card"><div class="kpi-top">${ICONS.trophy}</div><div class="kpi-val">${testsTaken}</div><strong>Tests taken</strong><span class="card-sub">topic quizzes and mocks</span></div>
      <div class="card kpi-card"><div class="kpi-top">${ICONS.target}</div><div class="kpi-val">${avgAcc}%</div><strong>Average accuracy</strong><span class="card-sub">across GATE practice</span></div>
    </div>

    <div class="card" style="margin-bottom:24px">
      <h3>Continue where you left off</h3>
      <div class="grid-3">
        <div class="card-hover" style="border:1px solid var(--border);border-radius:10px;padding:12px" onclick="state.activeBranch='XE';renderGate()"><div class="eyebrow">ENGINEERING MATHEMATICS</div><strong>Eigenvalues &amp; Transform Methods</strong><div class="card-sub">Click to open notes &amp; test</div></div>
        <div class="card-hover" style="border:1px solid var(--border);border-radius:10px;padding:12px" onclick="state.activeBranch='ECE';renderGate()"><div class="eyebrow">NETWORKS, SIGNALS &amp; SYSTEMS</div><strong>DC and AC circuit analysis</strong><div class="card-sub">Click to open notes &amp; test</div></div>
        <div class="card-hover" style="border:1px solid var(--border);border-radius:10px;padding:12px" onclick="state.activeBranch='CSE';renderGate()"><div class="eyebrow">ALGORITHMS</div><strong>Asymptotic Complexity &amp; Sorting</strong><div class="card-sub">Click to open notes &amp; test</div></div>
      </div>
    </div>

    <h2 style="font-size:20px;margin-bottom:12px">Choose your branch</h2>
    <div class="grid-3" style="margin-bottom:24px">
      ${GATE_BRANCHES.map(b => `
        <div class="card card-hover" onclick="state.activeBranch='${b.code}';renderGate()">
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
  `;
}

function toggleGateTopic(tid) {
  const idx = state.completedTopics.indexOf(tid);
  if (idx === -1) state.completedTopics.push(tid);
  else state.completedTopics.splice(idx, 1);
  saveState();
  renderGate();
}

function checkGateQ(code, si, oi, btn) {
  const b = GATE_BRANCHES.find(x => x.code === code);
  const sub = b.subjects[si];
  const isRight = oi === sub.ans;
  const expEl = document.getElementById(`gate-exp-${code}-${si}`);
  expEl.innerHTML = isRight
    ? `<strong style="color:var(--green)">Correct!</strong> ${sub.exp}`
    : `<strong style="color:#b91c1c">Incorrect.</strong> ${sub.exp}`;
  btn.classList.add("selected");
  state.gateAttempts.push({ code, topic: sub.topic, acc: isRight ? 100 : 0, date: new Date().toLocaleDateString() });
  saveState();
}

// =========================================================
// APTITUDE PREPARATION
// =========================================================
function renderAptitude() {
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
            <button class="btn btn-primary btn-sm" onclick="startAptQuiz('${t.id}')">Start test →</button>
          </div>
        </div>
      `).join("")}
    </div>
    <div class="card">
      <h3>Test history</h3>
      ${taken === 0 ? `<p class="card-sub">No attempts yet. Your scores appear here after your first test.</p>` : `
        <table class="data-table">
          <thead><tr><th>Test</th><th>Score</th><th>Accuracy</th><th>Date</th></tr></thead>
          <tbody>${state.aptAttempts.slice().reverse().map(a => `<tr><td><strong>${a.title}</strong></td><td>${a.score}/${a.total}</td><td><span class="tag tag-green">${a.pct}%</span></td><td>${a.date}</td></tr>`).join("")}</tbody>
        </table>
      `}
    </div>
  `;
}

function startAptQuiz(testId) {
  const test = APTITUDE_TESTS.find(t => t.id === testId);
  state.activeQuiz = {
    test, current: 0, answers: new Array(test.questions.length).fill(null),
    timeLeft: test.timeMin * 60, submitted: false
  };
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
  const qz = state.activeQuiz;
  const q = qz.test.questions[qz.current];
  const m = Math.floor(qz.timeLeft / 60);
  const s = String(qz.timeLeft % 60).padStart(2, "0");

  if (qz.submitted) {
    const score = qz.test.questions.reduce((acc, item, i) => acc + (qz.answers[i] === item.ans ? 1 : 0), 0);
    const pct = Math.round((score / qz.test.questions.length) * 100);
    document.getElementById("workspaceContent").innerHTML = `
      <div class="card" style="margin-bottom:18px">
        <div class="eyebrow">TEST RESULT</div>
        <h1 class="page-title">${qz.test.title}</h1>
        <p style="font-size:18px">Score: <strong>${score} / ${qz.test.questions.length}</strong> (${pct}% accuracy)</p>
        <div style="display:flex;gap:10px;margin-top:8px">
          <button class="btn btn-primary btn-sm" onclick="state.activeQuiz=null;renderAptitude()">Back to Aptitude Prep</button>
          <button class="btn btn-outline btn-sm" onclick="startAptQuiz('${qz.test.id}')">Retry test</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${qz.test.questions.map((item, i) => {
          const ok = qz.answers[i] === item.ans;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>Q${i+1}. ${item.q}</strong>
                <span class="tag ${ok ? 'tag-green' : 'tag-red'}">${ok ? 'Correct' : 'Incorrect'}</span>
              </div>
              <div class="card-sub">Your answer: ${qz.answers[i] !== null ? item.opts[qz.answers[i]] : 'Skipped'} · Correct answer: <strong>${item.opts[item.ans]}</strong></div>
              <div class="concept-box">${item.exp}</div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    return;
  }

  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head">
      <div>
        <div class="eyebrow">${qz.test.cat}</div>
        <h1 class="page-title" style="font-size:24px">${qz.test.title}</h1>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <span class="timer-pill" id="quizTimer">${m}:${s}</span>
        <button class="btn btn-outline btn-sm" onclick="clearInterval(state.quizTimer);state.activeQuiz=null;renderAptitude()">Exit</button>
      </div>
    </div>
    <div class="quiz-layout">
      <div class="card">
        <div class="card-sub">Question ${qz.current + 1} of ${qz.test.questions.length}</div>
        <h3 style="font-size:17px">${q.q}</h3>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${q.opts.map((opt, oi) => `
            <button class="quiz-option ${qz.answers[qz.current] === oi ? 'selected' : ''}" onclick="state.activeQuiz.answers[${qz.current}]=${oi};renderQuizRunner()">
              <strong>${String.fromCharCode(65+oi)}.</strong> ${opt}
            </button>
          `).join("")}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px">
          <button class="btn btn-outline btn-sm" ${qz.current === 0 ? 'disabled' : ''} onclick="state.activeQuiz.current--;renderQuizRunner()">← Previous</button>
          ${qz.current < qz.test.questions.length - 1
            ? `<button class="btn btn-primary btn-sm" onclick="state.activeQuiz.current++;renderQuizRunner()">Next →</button>`
            : `<button class="btn btn-primary btn-sm" onclick="submitAptQuiz()">Submit Test</button>`}
        </div>
      </div>
      <div class="card">
        <h3>Question Palette</h3>
        <div class="quiz-palette">
          ${qz.test.questions.map((_, i) => `
            <button class="palette-btn ${i === qz.current ? 'current' : (qz.answers[i] !== null ? 'answered' : '')}" onclick="state.activeQuiz.current=${i};renderQuizRunner()">${i+1}</button>
          `).join("")}
        </div>
        <button class="btn btn-primary btn-block btn-sm" onclick="submitAptQuiz()" style="margin-top:8px">Finish &amp; Submit</button>
      </div>
    </div>
  `;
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

// =========================================================
// NEAT RESUME BUILDER (BASE44 STYLE, NO RESUME ANALYSIS)
// =========================================================
function ensureResumeShape(r) {
  r.name = r.name ?? "Keerthana KM";
  r.email = r.email ?? "k07960581@gmail.com";
  r.phone = r.phone ?? "+916361961850";
  r.location = r.location ?? "Mandya";
  r.linkedin = r.linkedin ?? "https://www.linkedin.com/in/keerthana-k-m";
  r.github = r.github ?? "https://github.com/k07960581-sudo";
  r.objective = r.objective ?? "Motivated Electronics and Communication Engineering student with an interest in technology, innovation, and problem-solving. Eager to strengthen technical skills, gain practical experience, and contribute to real-world projects through continuous learning, teamwork, and innovation.";
  r.template = r.template || "ats";

  if (!r.edu || typeof r.edu !== "object") {
    r.edu = {
      sslcSchool: "Adarsha Vidyalaya R.M.S.A Gundlupet",
      sslcBoard: "KSEAB",
      sslcYear: "2023",
      sslcScore: "86",
      pucCollege: "B.G.S Girls PU College",
      pucStream: "PCMB",
      pucBoard: "KSEAB",
      pucYear: "2025",
      pucScore: "90",
      degName: "B.E",
      degCollege: "P.E.S College of Engineering, Mandya",
      degBranch: "EC",
      degStart: "2025",
      degEnd: "2029",
      degScore: "7.2"
    };
  }
  if (!Array.isArray(r.skillList)) {
    r.skillList = ["C Programming", "Python", "HTML", "CSS", "JavaScript", "PostgreSQL", "Arduino", "ESP32"];
  }
  if (!Array.isArray(r.projectList)) {
    r.projectList = [
      { title: "Agrotech", desc: "Developing a smart agriculture solution that integrates sensor-based data collection with digital monitoring.\nWorking on AI-driven recommendations and smart alerts to support agricultural decision-making." },
      { title: "CareerConnect", desc: "Built a student career portal featuring internships, placements, scholarships, GATE prep, and a structured Resume Builder." }
    ];
  }
  if (!Array.isArray(r.internshipList)) {
    r.internshipList = [
      { title: "Technical Intern – Sunex Technologies", desc: "Gained hands-on exposure to Linux environments using WSL.\nWorked with Docker and containerized services.\nExplored PostgreSQL, pgvector and Redis." }
    ];
  }
  if (!Array.isArray(r.workList)) r.workList = [];
  if (!Array.isArray(r.certList)) r.certList = [];
  if (!Array.isArray(r.hackList)) r.hackList = [];
  if (!Array.isArray(r.activityList)) r.activityList = [];
  if (!Array.isArray(r.langList)) r.langList = ["English", "Kannada", "Hindi"];
  r.additional = r.additional ?? "";
}

function escapeAttr(val) {
  return String(val ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderResume() {
  const r = state.resume;
  ensureResumeShape(r);

  const entryCardHtml = (key, titleLabel, titlePh, descPh, addLabel, heading, sub) => `
    <div class="card">
      <div class="rb-card-head">
        <div>
          <h3>${heading}</h3>
          <p class="card-sub">${sub}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="addResumeEntry('${key}')">+ ${addLabel}</button>
      </div>
      <div id="list-${key}" style="display:flex;flex-direction:column;gap:12px">
        ${r[key].length === 0 ? `<p class="card-sub" style="padding:8px 0">Nothing added yet.</p>` : r[key].map((item, i) => `
          <div class="rb-entry">
            <div class="rb-entry-head">
              <span>${titleLabel} ${i + 1}</span>
              <button type="button" class="rb-del-btn" title="Remove" onclick="removeResumeEntry('${key}', ${i})">${ICONS.trash}</button>
            </div>
            <div class="form-group">
              <label>${titleLabel}</label>
              <input type="text" value="${escapeAttr(item.title)}" placeholder="${titlePh}" oninput="updateResumeEntry('${key}', ${i}, 'title', this.value)" />
            </div>
            <div class="form-group">
              <label>Description — write it in your own words, one point per line</label>
              <textarea rows="3" placeholder="${descPh}" oninput="updateResumeEntry('${key}', ${i}, 'desc', this.value)">${escapeAttr(item.desc)}</textarea>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head no-print">
      <div>
        <div class="eyebrow">RESUME BUILDER</div>
        <h1 class="page-title" style="font-size:26px">Build your resume inside CareerConnect</h1>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-outline btn-sm" onclick="window.print()">Download PDF</button>
        <button class="btn btn-primary btn-sm" id="saveResumeBtn">Save resume</button>
      </div>
    </div>

    <div class="resume-layout">
      <div class="resume-form-col" style="display:flex;flex-direction:column;gap:16px">
        <div class="card">
          <h3>Personal information</h3>
          <div class="form-row">
            <div class="form-group"><label>Full name</label><input id="rName" value="${escapeAttr(r.name)}" /></div>
            <div class="form-group"><label>Email</label><input id="rEmail" value="${escapeAttr(r.email)}" /></div>
            <div class="form-group"><label>Phone</label><input id="rPhone" value="${escapeAttr(r.phone)}" /></div>
            <div class="form-group"><label>Location</label><input id="rLoc" value="${escapeAttr(r.location)}" /></div>
            <div class="form-group"><label>LinkedIn</label><input id="rLinked" value="${escapeAttr(r.linkedin)}" /></div>
            <div class="form-group"><label>GitHub</label><input id="rGit" value="${escapeAttr(r.github)}" /></div>
          </div>
        </div>

        <div class="card">
          <h3>Career objective</h3>
          <div class="form-group"><textarea id="rObj" rows="3" placeholder="Brief summary about your goals and strengths...">${escapeAttr(r.objective)}</textarea></div>
        </div>

        <div class="card">
          <div>
            <h3>Education</h3>
            <p class="card-sub">Fill SSLC, PUC or Diploma, and your degree. Leave any part blank if it does not apply.</p>
          </div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">SSLC (Class 10)</div>
            <div class="form-row">
              <div class="form-group"><label>School name</label><input id="eSslcSchool" value="${escapeAttr(r.edu.sslcSchool)}" /></div>
              <div class="form-group"><label>Board</label><input id="eSslcBoard" value="${escapeAttr(r.edu.sslcBoard)}" /></div>
              <div class="form-group"><label>Year of passing</label><input id="eSslcYear" value="${escapeAttr(r.edu.sslcYear)}" /></div>
              <div class="form-group"><label>Percentage / CGPA</label><input id="eSslcScore" value="${escapeAttr(r.edu.sslcScore)}" /></div>
            </div>
          </div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">PUC / Diploma (Class 12)</div>
            <div class="form-row">
              <div class="form-group"><label>College / institution</label><input id="ePucCollege" value="${escapeAttr(r.edu.pucCollege)}" /></div>
              <div class="form-group"><label>Stream / branch</label><input id="ePucStream" value="${escapeAttr(r.edu.pucStream)}" /></div>
              <div class="form-group"><label>Board</label><input id="ePucBoard" value="${escapeAttr(r.edu.pucBoard)}" /></div>
              <div class="form-group"><label>Year of passing</label><input id="ePucYear" value="${escapeAttr(r.edu.pucYear)}" /></div>
              <div class="form-group"><label>Percentage / CGPA</label><input id="ePucScore" value="${escapeAttr(r.edu.pucScore)}" /></div>
            </div>
          </div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">Degree (B.E. / B.Tech)</div>
            <div class="form-row">
              <div class="form-group"><label>Degree</label><input id="eDegName" value="${escapeAttr(r.edu.degName)}" /></div>
              <div class="form-group"><label>College name</label><input id="eDegCollege" value="${escapeAttr(r.edu.degCollege)}" /></div>
              <div class="form-group"><label>Branch / specialisation</label><input id="eDegBranch" value="${escapeAttr(r.edu.degBranch)}" /></div>
              <div class="form-group"><label>Start year</label><input id="eDegStart" value="${escapeAttr(r.edu.degStart)}" /></div>
              <div class="form-group"><label>End year</label><input id="eDegEnd" value="${escapeAttr(r.edu.degEnd)}" /></div>
              <div class="form-group"><label>CGPA / percentage</label><input id="eDegScore" value="${escapeAttr(r.edu.degScore)}" /></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="rb-card-head">
            <div>
              <h3>Technical skills</h3>
              <p class="card-sub">Add one skill per row — just the name. They print as a comma-separated list.</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="addSkillBtn">+ Add skill</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${r.skillList.length === 0 ? `<p class="card-sub">No skills added yet. Click "+ Add skill".</p>` : r.skillList.map((skill, idx) => `
              <div class="rb-entry">
                <div class="rb-entry-head">
                  <span>ENTRY ${idx + 1}</span>
                  <button type="button" class="rb-del-btn" title="Delete skill" onclick="removeResumeSkill(${idx})">${ICONS.trash}</button>
                </div>
                <div class="form-group">
                  <label>Skill name</label>
                  <input type="text" value="${escapeAttr(skill)}" placeholder="e.g. Python" oninput="updateResumeSkill(${idx}, this.value)" />
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        ${entryCardHtml("projectList", "Project name", "e.g. Smart Agriculture System", "Describe what you built, tools used and result...", "Add project", "Projects", "One project per entry. Describe what you built, the tools you used and the result — one point per line.")}
        ${entryCardHtml("internshipList", "Internship (organisation and role)", "e.g. Technical Intern – Sunex Technologies", "What you worked on and learned...", "Add internship", "Internship experience", "Write your internship in your own words — organisation, what you did and what changed because of it.")}
        ${entryCardHtml("workList", "Role and organisation", "e.g. Team Lead – SkillConnect", "Your responsibilities and contributions...", "Add experience", "Work experience", "Any part-time, freelance or full-time work you want the recruiter to see.")}
        ${entryCardHtml("certList", "Certification", "e.g. IBM AI Fundamentals, 2026", "Key skills or outcomes from this certification...", "Add certification", "Certifications", "Add as many as you like, with what you learned or built.")}
        ${entryCardHtml("hackList", "Hackathon", "e.g. AgriTech Edition 2026", "What problem you solved and your outcome...", "Add hackathon", "Hackathons", "Include hackathons, innovation challenges and competitions.")}
        ${entryCardHtml("activityList", "Activity / Role", "e.g. College Magazine Contributor", "Describe your role and impact...", "Add activity", "Activities and positions of responsibility", "Clubs, volunteering, leadership or campus activities.")}

        <div class="card">
          <h3>Languages known</h3>
          <div class="rb-lang-row">
            <input type="text" id="langInput" placeholder="e.g. English, Hindi, Kannada" />
            <button type="button" class="btn btn-primary btn-sm" id="addLangBtn">+</button>
          </div>
          <div class="tags" style="margin-top:4px">
            ${r.langList.length === 0 ? `<span class="card-sub">Nothing added yet.</span>` : r.langList.map((l, i) => `
              <span class="rb-chip">${escapeAttr(l)} <button type="button" onclick="removeResumeLang(${i})">×</button></span>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <h3>Additional information</h3>
          <div class="form-group">
            <textarea id="rAdditional" rows="3" placeholder="Anything else a recruiter should know — availability, relocation preference, publications.">${escapeAttr(r.additional)}</textarea>
          </div>
        </div>
      </div>

      <div class="lp-shell">
        <div class="lp-topbar no-print">
          <span class="lp-title">${ICONS.dashboard} Live preview</span>
          <select id="rTemplate">
            <option value="ats" ${r.template === "ats" ? "selected" : ""}>ATS standard</option>
            <option value="modern" ${r.template === "modern" ? "selected" : ""}>Modern clean</option>
            <option value="classic" ${r.template === "classic" ? "selected" : ""}>Classic serif</option>
          </select>
        </div>
        <div class="resume-preview" id="resumePreview"></div>
      </div>
    </div>
  `;

  const bindIds = {
    rName: v => r.name = v,
    rEmail: v => r.email = v,
    rPhone: v => r.phone = v,
    rLoc: v => r.location = v,
    rLinked: v => r.linkedin = v,
    rGit: v => r.github = v,
    rObj: v => r.objective = v,
    rAdditional: v => r.additional = v,
    eSslcSchool: v => r.edu.sslcSchool = v,
    eSslcBoard: v => r.edu.sslcBoard = v,
    eSslcYear: v => r.edu.sslcYear = v,
    eSslcScore: v => r.edu.sslcScore = v,
    ePucCollege: v => r.edu.pucCollege = v,
    ePucStream: v => r.edu.pucStream = v,
    ePucBoard: v => r.edu.pucBoard = v,
    ePucYear: v => r.edu.pucYear = v,
    ePucScore: v => r.edu.pucScore = v,
    eDegName: v => r.edu.degName = v,
    eDegCollege: v => r.edu.degCollege = v,
    eDegBranch: v => r.edu.degBranch = v,
    eDegStart: v => r.edu.degStart = v,
    eDegEnd: v => r.edu.degEnd = v,
    eDegScore: v => r.edu.degScore = v
  };
  Object.entries(bindIds).forEach(([id, setter]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", e => { setter(e.target.value); drawResumePreview(); });
  });

  document.getElementById("rTemplate").addEventListener("change", e => {
    r.template = e.target.value;
    drawResumePreview();
  });

  document.getElementById("addSkillBtn").addEventListener("click", () => {
    r.skillList.push("");
    renderResume();
  });

  const addLang = () => {
    const input = document.getElementById("langInput");
    const items = input.value.split(",").map(s => s.trim()).filter(Boolean);
    if (!items.length) return;
    items.forEach(item => { if (!r.langList.includes(item)) r.langList.push(item); });
    input.value = "";
    renderResume();
  };
  document.getElementById("addLangBtn").addEventListener("click", addLang);
  document.getElementById("langInput").addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); addLang(); }
  });

  document.getElementById("saveResumeBtn").addEventListener("click", () => {
    saveState();
    showToast("Resume saved");
  });

  drawResumePreview();
}

function addResumeEntry(key) { state.resume[key].push({ title: "", desc: "" }); renderResume(); }
function removeResumeEntry(key, i) { state.resume[key].splice(i, 1); renderResume(); }
function updateResumeEntry(key, i, field, val) { state.resume[key][i][field] = val; drawResumePreview(); }
function removeResumeSkill(i) { state.resume.skillList.splice(i, 1); renderResume(); }
function updateResumeSkill(i, val) { state.resume.skillList[i] = val; drawResumePreview(); }
function removeResumeLang(i) { state.resume.langList.splice(i, 1); renderResume(); }

function drawResumePreview() {
  const r = state.resume;
  const preview = document.getElementById("resumePreview");
  if (!preview) return;
  preview.className = `resume-preview ${r.template === "modern" ? "tpl-modern" : r.template === "classic" ? "tpl-classic" : ""}`;

  const renderSectionEntries = (heading, arr) => {
    const valid = (arr || []).filter(x => (x.title || "").trim() || (x.desc || "").trim());
    if (!valid.length) return "";
    return `
      <div class="rp-section">
        <h4>${heading}</h4>
        ${valid.map(item => `
          <div class="rp-item">
            ${item.title ? `<strong>${escapeAttr(item.title)}</strong>` : ""}
            ${item.desc ? `<ul>${item.desc.split("\n").map(l => l.trim()).filter(Boolean).map(l => `<li>${escapeAttr(l)}</li>`).join("")}</ul>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  };

  const e = r.edu || {};
  const eduHtml = [
    e.sslcSchool ? `<div class="rp-edu-row"><strong>SSLC (Class 10)</strong><span>${escapeAttr(e.sslcYear)}</span></div><div>${[e.sslcSchool, e.sslcBoard, e.sslcScore].filter(Boolean).map(escapeAttr).join(" · ")}</div>` : "",
    e.pucCollege ? `<div class="rp-edu-row"><strong>PUC / Diploma (Class 12)${e.pucStream ? `, ${escapeAttr(e.pucStream)}` : ""}</strong><span>${escapeAttr(e.pucYear)}</span></div><div>${[e.pucCollege, e.pucBoard, e.pucScore].filter(Boolean).map(escapeAttr).join(" · ")}</div>` : "",
    e.degCollege || e.degName ? `<div class="rp-edu-row"><strong>${[e.degName, e.degBranch].filter(Boolean).map(escapeAttr).join(", ")}</strong><span>${[e.degStart, e.degEnd].filter(Boolean).map(escapeAttr).join(" – ")}</span></div><div>${[e.degCollege, e.degScore].filter(Boolean).map(escapeAttr).join(" · ")}</div>` : ""
  ].filter(Boolean).join("");

  const cleanSkills = (r.skillList || []).map(s => s.trim()).filter(Boolean).join(", ");
  const contactLine1 = [r.email, r.phone, r.location].filter(Boolean).map(escapeAttr).join(" · ");
  const contactLine2 = [r.linkedin, r.github].filter(Boolean).map(escapeAttr).join(" · ");

  preview.innerHTML = `
    <h2>${escapeAttr((r.name || "").toUpperCase())}</h2>
    <div class="resume-contact">${contactLine1}${contactLine2 ? `<br/>${contactLine2}` : ""}</div>
    ${r.objective ? `<div class="rp-section"><h4>Career Objective</h4><p>${escapeAttr(r.objective)}</p></div>` : ""}
    ${eduHtml ? `<div class="rp-section"><h4>Education</h4>${eduHtml}</div>` : ""}
    ${cleanSkills ? `<div class="rp-section"><h4>Technical Skills</h4><p>${escapeAttr(cleanSkills)}</p></div>` : ""}
    ${renderSectionEntries("Projects", r.projectList)}
    ${renderSectionEntries("Internship Experience", r.internshipList)}
    ${renderSectionEntries("Work Experience", r.workList)}
    ${renderSectionEntries("Certifications", r.certList)}
    ${renderSectionEntries("Hackathons", r.hackList)}
    ${renderSectionEntries("Activities & Responsibility", r.activityList)}
    ${r.langList && r.langList.length ? `<div class="rp-section"><h4>Languages Known</h4><p>${r.langList.map(escapeAttr).join(", ")}</p></div>` : ""}
    ${r.additional ? `<div class="rp-section"><h4>Additional Information</h4><p>${escapeAttr(r.additional)}</p></div>` : ""}
  `;
}

// =========================================================
// OTHER WORKSPACE PAGES
// =========================================================
function renderApplications() {
  const apps = state.applications;
  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY APPLICATIONS</div><h1 class="page-title">Track every application in one place</h1></div>
      <button class="btn btn-primary btn-sm" onclick="state.applications.push({id:Date.now(),title:'Software Engineer Intern',company:'Sample Corp',status:'Planning',date:new Date().toLocaleDateString()});saveState();renderApplications()">+ Add application</button>
    </div>
    <div class="grid-3" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">IN PROGRESS</div><strong style="font-size:26px">${apps.filter(a=>a.status==='In Progress').length}</strong></div>
      <div class="card"><div class="card-sub">SHORTLISTED</div><strong style="font-size:26px">${apps.filter(a=>a.status==='Shortlisted').length}</strong></div>
      <div class="card"><div class="card-sub">PLANNING</div><strong style="font-size:26px">${apps.filter(a=>a.status==='Planning').length}</strong></div>
    </div>
    ${apps.length === 0 ? `<div class="empty-state"><h3>No applications tracked yet</h3><p>Use Track on any internship or placement, or add an application manually.</p></div>` : `
      <table class="data-table">
        <thead><tr><th>Role</th><th>Company</th><th>Status</th><th>Added</th><th></th></tr></thead>
        <tbody>${apps.map((a,i) => `<tr><td><strong>${a.title}</strong></td><td>${a.company}</td><td><span class="tag tag-purple">${a.status}</span></td><td>${a.date}</td><td><button class="btn-link" onclick="state.applications.splice(${i},1);saveState();renderApplications()">Remove</button></td></tr>`).join("")}</tbody>
      </table>
    `}
  `;
}

function renderBookmarks() {
  const saved = [...INTERNSHIPS, ...PLACEMENTS, ...SCHOLARSHIPS, ...COURSES].filter(x => state.bookmarks.includes(x.id));
  document.getElementById("workspaceContent").innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY BOOKMARKS</div><h1 class="page-title">Everything you saved</h1></div>
      <span class="tag tag-purple">${saved.length} saved</span>
    </div>
    ${saved.length === 0 ? `<div class="empty-state"><h3>Nothing saved yet</h3><p>Use the bookmark icon on any opportunity, scholarship or course.</p><br/><button class="btn btn-primary btn-sm" data-route="internships">Browse internships</button></div>` : `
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
      <div class="tags">${["Internship","Placement","Job","Scholarship","Course","Aptitude","GATE","Deadline","Announcement"].map(t => `<span class="badge-soft">${t}</span>`).join("")}</div>
    </div>
    <div class="empty-state"><h3>No notifications here</h3><p>New opportunities matching your department and deadline reminders will appear here.</p></div>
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
      <button class="btn btn-primary btn-sm" style="align-self:flex-start" onclick="showToast('Profile updated')">Save profile</button>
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
        <div class="card"><div class="card-sub">APTITUDE ATTEMPTS</div><strong style="font-size:24px">${state.aptAttempts.length}</strong></div>
        <div class="card"><div class="card-sub">GATE ATTEMPTS</div><strong style="font-size:24px">${state.gateAttempts.length}</strong></div>
        <div class="card"><div class="card-sub">TRACKED APPLICATIONS</div><strong style="font-size:24px">${state.applications.length}</strong></div>
        <div class="card"><div class="card-sub">SAVED BOOKMARKS</div><strong style="font-size:24px">${state.bookmarks.length}</strong></div>
      </div>
    `;
  } else if (state.adminTab === "companies") {
    body = `<table class="data-table"><thead><tr><th>Company</th><th>Industry</th><th>HQ</th><th>Active</th></tr></thead><tbody>${COMPANIES.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.industry}</td><td>${c.hq}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else if (state.adminTab === "opportunities") {
    body = `<table class="data-table"><thead><tr><th>Role</th><th>Organisation</th><th>Deadline</th><th>Active</th></tr></thead><tbody>${[...INTERNSHIPS,...PLACEMENTS].map(o => `<tr><td><strong>${o.role}</strong></td><td>${o.company}</td><td>${o.deadline}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else {
    body = `<table class="data-table"><thead><tr><th>Scholarship</th><th>Type</th><th>Deadline</th><th>Active</th></tr></thead><tbody>${SCHOLARSHIPS.map(s => `<tr><td><strong>${s.title}</strong></td><td>${s.active?'Active':'Expired'}</td><td>${s.deadline}</td><td>${s.active?'Yes':'No'}</td></tr>`).join("")}</tbody></table>`;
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
buildSidebar();
initAuth();
if (state.user) enterApp("home");