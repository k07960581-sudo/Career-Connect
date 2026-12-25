import { ICONS } from "./icons.js";
import { COMPANIES } from "./companies.js";
import { INTERNSHIPS, opportunityCard } from "./internships.js";
import { PLACEMENTS } from "./placements.js";
import { SCHOLARSHIPS } from "./scholarships.js";

export function renderHome() {
  document.getElementById("publicMain").innerHTML = `
    <div class="hero-wrap">
      <div class="hero">
        <div>
          <span class="pill-badge">${ICONS.sparkle} Built for college students</span>
          <h1>Your career starts <span>here</span>, not after graduation.</h1>
          <p>Discover verified internships, placements, scholarships and courses. Build an ATS-friendly resume, prepare for aptitude and GATE, and never miss a deadline again.</p>
          <div class="hero-search">
            <div class="search-input-wrap">${ICONS.search}<input type="text" placeholder="Search internships, companies, skills..." /></div>
            <button class="btn btn-primary" data-route="internships">Start exploring</button>
          </div>
          <div class="hero-meta">
            <span>${ICONS.building} Official companies</span>
            <span>${ICONS.briefcase} Official portals</span>
            <span>${ICONS.bell} Deadline tracking</span>
          </div>
        </div>
        <div class="closing-card">
          <div class="closing-head"><h3>Quick Portals</h3><span class="badge-soft">Official links</span></div>
          <div class="closing-item" style="cursor:pointer" data-route="gate">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">${ICONS.cap}</div><div><strong style="font-size:13.5px">GATE Preparation</strong><div class="card-sub">Concepts, waveforms &amp; IIT archive</div></div></div>
            ${ICONS.arrow}
          </div>
          <div class="closing-item" style="cursor:pointer" data-route="scholarships">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">${ICONS.shield}</div><div><strong style="font-size:13.5px">Karnataka SSP &amp; NSP</strong><div class="card-sub">Official scholarship portals</div></div></div>
            ${ICONS.arrow}
          </div>
          <div class="closing-item" style="cursor:pointer" data-route="resume">
            <div style="display:flex;gap:10px;align-items:center"><div class="date-box">${ICONS.file}</div><div><strong style="font-size:13.5px">ATS Resume Builder</strong><div class="card-sub">Build &amp; download as PDF</div></div></div>
            ${ICONS.arrow}
          </div>
          <div class="closing-stats">
            <div><strong>${COMPANIES.length}+</strong><span>Companies</span></div>
            <div><strong>${SCHOLARSHIPS.length}</strong><span>Portals</span></div>
            <div><strong>5+</strong><span>GATE Branches</span></div>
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
          [ICONS.briefcase, "Internships", "Official company career pages", "internships"],
          [ICONS.target, "Placements", "Campus, off-campus & govt drives", "placements"],
          [ICONS.shield, "Scholarships", "Karnataka SSP & NSP portals", "scholarships"],
          [ICONS.book, "Courses", "NPTEL, CS50x & freeCodeCamp", "courses"],
          [ICONS.brain, "Aptitude", "Timed mock tests and drills", "aptitude"],
          [ICONS.cap, "GATE Prep", "Subject-wise concepts & tests", "gate"]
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
        <div><div class="eyebrow">INTERNSHIPS</div><h2 class="section-title">Explore internships</h2><p class="section-sub">Direct links to official company career portals.</p></div>
        <button class="btn-link" data-route="internships">View all →</button>
      </div>
      <div class="grid-3">${INTERNSHIPS.slice(0, 3).map(i => opportunityCard(i, i.stipend)).join("")}</div>
    </div>

    <div class="container">
      <div class="section-head">
        <div><div class="eyebrow">PLACEMENTS</div><h2 class="section-title">Placement &amp; job portals</h2><p class="section-sub">Campus, off-campus and government recruitment portals.</p></div>
        <button class="btn-link" data-route="placements">View all →</button>
      </div>
      <div class="grid-3">${PLACEMENTS.slice(0, 3).map(p => opportunityCard(p, p.ctc)).join("")}</div>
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
          <p>Subject-wise concepts, waveforms, derivations, formulas, shortcuts and official IIT papers.</p>
          <button class="btn btn-light" data-route="gate">Open GATE prep →</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="cta-box">
        <div>
          <h2 class="section-title" style="margin-bottom:10px">Build your ATS-friendly resume</h2>
          <p class="page-subtitle">Start with a clean blank canvas directly inside CareerConnect, add your own details, and download a formatted PDF anytime.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" data-route="resume">Open Resume Builder</button>
            <button class="btn btn-outline" data-route="profile">Create Student Profile</button>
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