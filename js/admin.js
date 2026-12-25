import { state } from "./state.js";
import { COMPANIES } from "./companies.js";
import { INTERNSHIPS } from "./internships.js";
import { PLACEMENTS } from "./placements.js";
import { SCHOLARSHIPS } from "./scholarships.js";

export function renderAdmin() {
  const tabs = ["analytics", "companies", "opportunities", "scholarships"];
  let body = "";

  if (state.adminTab === "analytics") {
    body = `
      <div class="grid-4">
        <div class="card"><div class="card-sub">COMPANIES</div><strong style="font-size:24px">${COMPANIES.length}</strong></div>
        <div class="card"><div class="card-sub">OPPORTUNITIES</div><strong style="font-size:24px">${INTERNSHIPS.length + PLACEMENTS.length}</strong></div>
        <div class="card"><div class="card-sub">SCHOLARSHIPS</div><strong style="font-size:24px">${SCHOLARSHIPS.length}</strong></div>
        <div class="card"><div class="card-sub">APTITUDE ATTEMPTS</div><strong style="font-size:24px">${state.aptAttempts.length}</strong></div>
        <div class="card"><div class="card-sub">GATE ATTEMPTS</div><strong style="font-size:24px">${state.gateAttempts.length}</strong></div>
        <div class="card"><div class="card-sub">TRACKED APPLICATIONS</div><strong style="font-size:24px">${state.applications.length}</strong></div>
        <div class="card"><div class="card-sub">SAVED BOOKMARKS</div><strong style="font-size:24px">${state.bookmarks.length}</strong></div>
      </div>
    `;
  } else if (state.adminTab === "companies") {
    body = `<table class="data-table"><thead><tr><th>Company</th><th>Industry</th><th>HQ</th><th>Active</th></tr></thead><tbody>${COMPANIES.map(c => `<tr><td><strong>${c.name}</strong></td><td>${c.industry}</td><td>${c.hq}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else if (state.adminTab === "opportunities") {
    body = `<table class="data-table"><thead><tr><th>Role</th><th>Organisation</th><th>Deadline</th><th>Active</th></tr></thead><tbody>${[...INTERNSHIPS, ...PLACEMENTS].map(o => `<tr><td><strong>${o.role}</strong></td><td>${o.company}</td><td>${o.deadline}</td><td>Yes</td></tr>`).join("")}</tbody></table>`;
  } else {
    body = `<table class="data-table"><thead><tr><th>Scholarship</th><th>Status</th><th>Deadline</th></tr></thead><tbody>${SCHOLARSHIPS.map(s => `<tr><td><strong>${s.title}</strong></td><td>${s.status}</td><td>${s.deadline}</td></tr>`).join("")}</tbody></table>`;
  }

  const root = document.getElementById("workspaceContent");
  root.innerHTML = `
    <div class="admin-header">
      <div class="admin-header-top">
        <div><div style="font-size:11px;opacity:0.7;letter-spacing:0.08em">ADMIN CONSOLE</div><h1 style="font-size:24px">CareerConnect operations</h1></div>
        <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2)" data-route="home">← Student view</button>
      </div>
      <div class="admin-tabs">
        ${tabs.map(t => `<button class="admin-tab ${state.adminTab === t ? 'active' : ''}" data-admin-tab="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}
      </div>
    </div>
    ${body}
  `;

  root.querySelectorAll("[data-admin-tab]").forEach(btn => {
    btn.addEventListener("click", () => { state.adminTab = btn.dataset.adminTab; renderAdmin(); });
  });
}