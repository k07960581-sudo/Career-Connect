import { ICONS } from "./icons.js";
import { state } from "./state.js";

export const SCHOLARSHIPS = [
  { id: "s1", title: "Karnataka SSP — Post-Matric Scholarship for OBC and Minority Students", provider: "Government of Karnataka — Backward Classes / Minority Welfare", status: "Check portal", amount: "Maintenance allowance as notified", income: "As notified per scheme year", docs: "Caste/Minority cert, Income cert, Aadhaar, Bank passbook", deadline: "Apply via SSP circular", tags: ["Karnataka", "State", "OBC", "Undergraduate"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s2", title: "Karnataka SSP — Post-Matric Scholarship for SC and ST Students", provider: "Government of Karnataka — Social Welfare Department", status: "Check portal", amount: "Maintenance allowance and fee component", income: "As notified per scheme year", docs: "Caste cert, Income cert, Aadhaar, Bank passbook", deadline: "Window announced yearly", tags: ["Karnataka", "State", "SC/ST", "Undergraduate"], url: "https://ssp.postmatric.karnataka.gov.in" },
  { id: "s3", title: "National Scholarship Portal (NSP) Schemes", provider: "Government of India", status: "Check portal", amount: "As per scheme guidelines", income: "As per scheme guidelines", docs: "Income cert, Marks card, Bonafide, Aadhaar", deadline: "Check NSP portal", tags: ["All India", "Central", "Merit / Need"], url: "https://scholarships.gov.in" },
  { id: "s4", title: "AICTE Pragati / Saksham Scholarships", provider: "AICTE, Ministry of Education", status: "Check portal", amount: "As notified by AICTE", income: "As notified by AICTE", docs: "Admission letter, Income proof, Marks card", deadline: "Apply via NSP", tags: ["All India", "Central", "Technical"], url: "https://www.aicte-india.org" }
];

export function renderScholarships() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">SCHOLARSHIPS</div>
      <h1 class="page-title">Official scholarship portals</h1>
      <p class="page-subtitle">Apply only through official government portals. Always confirm active windows and circulars directly on the website.</p>
      <div class="info-banner">
        <strong>Official Portals for Karnataka &amp; All-India UG Students</strong>
        <p>Start with Karnataka State Scholarship Portal (SSP) for state schemes and National Scholarship Portal (NSP) for central schemes.</p>
        <div class="info-links">
          <a href="https://ssp.postmatric.karnataka.gov.in" target="_blank" rel="noopener" class="pill-link">Karnataka SSP ↗</a>
          <a href="https://scholarships.gov.in" target="_blank" rel="noopener" class="pill-link">National Scholarship Portal ↗</a>
          <a href="https://www.aicte-india.org" target="_blank" rel="noopener" class="pill-link">AICTE ↗</a>
        </div>
      </div>
      <div class="grid-2">
        ${SCHOLARSHIPS.map(s => `
          <div class="card">
            <div class="card-head">
              <div class="card-title-row">
                <div class="icon-box green">${ICONS.shield}</div>
                <div><div class="card-title">${s.title}</div><div class="card-sub">${s.provider}</div></div>
              </div>
              <button class="bookmark-btn ${state.bookmarks.includes(s.id) ? 'saved' : ''}" data-bookmark="${s.id}">${ICONS.bookmark}</button>
            </div>
            <div class="tags">
              <span class="tag tag-green">${s.status}</span>
              ${s.tags.map((t, idx) => `<span class="tag ${idx >= 1 ? 'tag-purple' : ''}">${t}</span>`).join("")}
            </div>
            <div class="grid-2" style="gap:10px;font-size:12.5px">
              <div><div class="card-sub">AMOUNT</div><strong style="color:var(--green)">${s.amount}</strong></div>
              <div><div class="card-sub">INCOME LIMIT</div><span>${s.income}</span></div>
              <div><div class="card-sub">DOCUMENTS</div><span>${s.docs}</span></div>
              <div><div class="card-sub">DEADLINE</div><span>${s.deadline}</span></div>
            </div>
            <a href="${s.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="margin-top:auto;align-self:flex-start">Official portal ↗</a>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}