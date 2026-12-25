import { opportunityCard } from "./internships.js";

export const PLACEMENTS = [
  { id: "p1", role: "Project Engineer", company: "Wipro", init: "W", loc: "Bengaluru", mode: "Hybrid", deadline: "Check official portal", skills: ["Java", "SQL"], ctc: "As notified", type: "Campus", dept: "CSE", url: "https://careers.wipro.com" },
  { id: "p2", role: "Systems Engineer", company: "Infosys", init: "I", loc: "Bengaluru", mode: "On-site", deadline: "Check official portal", skills: ["Java", "SQL", "OOP"], ctc: "As notified", type: "Campus", dept: "CSE", url: "https://www.infosys.com/careers" },
  { id: "p3", role: "Software Development Engineer", company: "Amazon", init: "A", loc: "Hyderabad", mode: "On-site", deadline: "Check official portal", skills: ["Java", "DSA", "System Design"], ctc: "As notified", type: "Off-campus", dept: "CSE", url: "https://www.amazon.jobs" },
  { id: "p4", role: "Member Technical Staff", company: "Zoho", init: "Z", loc: "Chennai", mode: "On-site", deadline: "Check official portal", skills: ["JavaScript", "Java", "SQL"], ctc: "As notified", type: "Off-campus", dept: "CSE", url: "https://www.zoho.com/careers" },
  { id: "p5", role: "Assistant System Engineer", company: "Tata Consultancy Services", init: "TC", loc: "Chennai", mode: "On-site", deadline: "Check official portal", skills: ["C", "SQL", "Communication"], ctc: "As notified", type: "Campus", dept: "ECE", url: "https://www.tcs.com/careers" },
  { id: "p6", role: "Graduate Engineer Trainee", company: "Bharat Electronics", init: "BE", loc: "Bengaluru", mode: "On-site", deadline: "Check official portal", skills: ["Electronics", "C", "Signals"], ctc: "As notified", type: "Government", dept: "ECE", url: "https://bel-india.in" }
];

export function renderPlacements() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">PLACEMENTS &amp; JOBS</div>
      <h1 class="page-title">Placement opportunities across sectors</h1>
      <p class="page-subtitle">Campus drives, off-campus recruitment and government jobs — linking to official application pages.</p>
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