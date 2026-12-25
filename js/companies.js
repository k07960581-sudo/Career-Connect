import { ICONS } from "./icons.js";

export const COMPANIES = [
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

export function renderCompanies() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">COMPANY DIRECTORY</div>
      <h1 class="page-title">Verified companies hiring students</h1>
      <p class="page-subtitle">Always verify active openings directly on each company's official careers page.</p>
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
        <div class="card-title-row">
          <div class="icon-box">${c.init}</div>
          <div><div class="card-title">${c.name}</div><div class="card-sub">${c.industry}</div></div>
        </div>
        <p class="card-sub">${c.name} is a ${c.industry.toLowerCase()} organisation headquartered in ${c.hq}.</p>
        <div class="tags">${c.depts.map(d => `<span class="tag tag-purple">${d}</span>`).join("")}</div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-top:auto">
          <span>${ICONS.pin} ${c.hq}</span>${ICONS.arrow}
        </div>
      </div>
    `).join("");
  };

  document.getElementById("compSearch").addEventListener("input", draw);
  document.getElementById("compInd").addEventListener("change", draw);
  draw();
}