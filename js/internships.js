import { ICONS } from "./icons.js";
import { state } from "./state.js";

export const INTERNSHIPS = [
  { id: "i1", role: "STEP Intern", company: "Google", init: "G", loc: "Bengaluru", mode: "Hybrid", deadline: "Check official portal", skills: ["DSA", "C++", "Problem Solving"], stipend: "As notified", dept: "CSE", url: "https://careers.google.com" },
  { id: "i2", role: "Technology Consulting Intern", company: "Deloitte India", init: "DI", loc: "Hyderabad", mode: "Hybrid", deadline: "Check official portal", skills: ["SQL", "Excel", "Communication"], stipend: "As notified", dept: "CSE", url: "https://www2.deloitte.com" },
  { id: "i3", role: "Product Development Intern", company: "Zoho", init: "Z", loc: "Chennai", mode: "On-site", deadline: "Check official portal", skills: ["JavaScript", "Problem Solving"], stipend: "As notified", dept: "CSE", url: "https://www.zoho.com/careers" },
  { id: "i4", role: "Product Engineering Intern", company: "Freshworks", init: "F", loc: "Chennai", mode: "Hybrid", deadline: "Check official portal", skills: ["Ruby", "JavaScript", "SQL"], stipend: "As notified", dept: "CSE", url: "https://www.freshworks.com/company/careers" },
  { id: "i5", role: "Explore Intern", company: "Microsoft", init: "M", loc: "Hyderabad", mode: "Hybrid", deadline: "Check official portal", skills: ["C#", "DSA"], stipend: "As notified", dept: "CSE", url: "https://careers.microsoft.com" },
  { id: "i6", role: "Embedded Systems Intern", company: "Bosch India", init: "BI", loc: "Bengaluru", mode: "On-site", deadline: "Check official portal", skills: ["C", "MATLAB", "CAN"], stipend: "As notified", dept: "ECE", url: "https://www.bosch.in/careers" },
  { id: "i7", role: "Software Engineering Intern", company: "Razorpay", init: "R", loc: "Bengaluru", mode: "Remote", deadline: "Check official portal", skills: ["Java", "REST", "SQL"], stipend: "As notified", dept: "CSE", url: "https://razorpay.com/jobs" },
  { id: "i8", role: "Electronics Design Intern", company: "Bharat Electronics", init: "BE", loc: "Bengaluru", mode: "On-site", deadline: "Check official portal", skills: ["Verilog", "C"], stipend: "As notified", dept: "ECE", url: "https://bel-india.in" },
  { id: "i9", role: "Controls Engineering Intern", company: "Honeywell", init: "H", loc: "Hyderabad", mode: "On-site", deadline: "Check official portal", skills: ["MATLAB", "C", "Controls"], stipend: "As notified", dept: "ECE", url: "https://careers.honeywell.com" }
];

export function opportunityCard(item, pay) {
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

export function renderInternships() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">INTERNSHIPS</div>
      <h1 class="page-title">Internships from official company portals</h1>
      <p class="page-subtitle">Filter by department and work mode. Every listing opens the recruiter's official website.</p>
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