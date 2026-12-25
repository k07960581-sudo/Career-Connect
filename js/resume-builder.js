import { ICONS } from "./icons.js";
import { state, saveState, showToast, escapeAttr } from "./state.js";

function ensureResumeShape(r) {
  r.name = r.name ?? "";
  r.email = r.email ?? "";
  r.phone = r.phone ?? "";
  r.location = r.location ?? "";
  r.linkedin = r.linkedin ?? "";
  r.github = r.github ?? "";
  r.objective = r.objective ?? "";
  r.template = r.template || "ats";
  if (!r.edu || typeof r.edu !== "object") {
    r.edu = {
      sslcSchool: "", sslcBoard: "", sslcYear: "", sslcScore: "",
      pucCollege: "", pucStream: "", pucBoard: "", pucYear: "", pucScore: "",
      degName: "", degCollege: "", degBranch: "", degStart: "", degEnd: "", degScore: ""
    };
  }
  if (!Array.isArray(r.skillList)) r.skillList = [];
  if (!Array.isArray(r.projectList)) r.projectList = [];
  if (!Array.isArray(r.internshipList)) r.internshipList = [];
  if (!Array.isArray(r.workList)) r.workList = [];
  if (!Array.isArray(r.certList)) r.certList = [];
  if (!Array.isArray(r.hackList)) r.hackList = [];
  if (!Array.isArray(r.activityList)) r.activityList = [];
  if (!Array.isArray(r.langList)) r.langList = [];
  r.additional = r.additional ?? "";
}

export function renderResume() {
  const r = state.resume;
  ensureResumeShape(r);

  const entryCardHtml = (key, titleLabel, titlePh, descPh, addLabel, heading, sub) => `
    <div class="card">
      <div class="rb-card-head">
        <div><h3>${heading}</h3><p class="card-sub">${sub}</p></div>
        <button type="button" class="btn btn-outline btn-sm" data-add-entry="${key}">+ ${addLabel}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${r[key].length === 0 ? `<p class="card-sub" style="padding:8px 0">Nothing added yet.</p>` : r[key].map((item, i) => `
          <div class="rb-entry">
            <div class="rb-entry-head">
              <span>${titleLabel} ${i + 1}</span>
              <button type="button" class="rb-del-btn" data-del-entry="${key}:${i}" title="Remove">${ICONS.trash}</button>
            </div>
            <div class="form-group"><label>${titleLabel}</label><input type="text" value="${escapeAttr(item.title)}" placeholder="${titlePh}" data-entry-field="${key}:${i}:title" /></div>
            <div class="form-group"><label>Description — one point per line</label><textarea rows="3" placeholder="${descPh}" data-entry-field="${key}:${i}:desc">${escapeAttr(item.desc)}</textarea></div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  const root = document.getElementById("workspaceContent");
  root.innerHTML = `
    <div class="section-head no-print">
      <div><div class="eyebrow">RESUME BUILDER</div><h1 class="page-title" style="font-size:26px">Build your resume inside CareerConnect</h1></div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-outline btn-sm" id="clearResumeBtn">Clear all</button>
        <button class="btn btn-outline btn-sm" id="printResumeBtn">Download PDF</button>
        <button class="btn btn-primary btn-sm" id="saveResumeBtn">Save resume</button>
      </div>
    </div>

    <div class="resume-layout">
      <div class="resume-form-col" style="display:flex;flex-direction:column;gap:16px">
        <div class="card">
          <h3>Personal information</h3>
          <div class="form-row">
            <div class="form-group"><label>Full name</label><input id="rName" placeholder="Your full name" value="${escapeAttr(r.name)}" /></div>
            <div class="form-group"><label>Email</label><input id="rEmail" placeholder="you@email.com" value="${escapeAttr(r.email)}" /></div>
            <div class="form-group"><label>Phone</label><input id="rPhone" placeholder="+91 ..." value="${escapeAttr(r.phone)}" /></div>
            <div class="form-group"><label>Location</label><input id="rLoc" placeholder="City, State" value="${escapeAttr(r.location)}" /></div>
            <div class="form-group"><label>LinkedIn</label><input id="rLinked" placeholder="https://linkedin.com/in/..." value="${escapeAttr(r.linkedin)}" /></div>
            <div class="form-group"><label>GitHub</label><input id="rGit" placeholder="https://github.com/..." value="${escapeAttr(r.github)}" /></div>
          </div>
        </div>
        <div class="card">
          <h3>Career objective</h3>
          <div class="form-group"><textarea id="rObj" rows="3" placeholder="Brief summary about your goals and strengths...">${escapeAttr(r.objective)}</textarea></div>
        </div>
        <div class="card">
          <div><h3>Education</h3><p class="card-sub">Fill SSLC, PUC or Diploma, and your degree. Leave any part blank if it does not apply.</p></div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">SSLC (Class 10)</div>
            <div class="form-row">
              <div class="form-group"><label>School name</label><input id="eSslcSchool" placeholder="School name" value="${escapeAttr(r.edu.sslcSchool)}" /></div>
              <div class="form-group"><label>Board</label><input id="eSslcBoard" placeholder="e.g. KSEAB / CBSE" value="${escapeAttr(r.edu.sslcBoard)}" /></div>
              <div class="form-group"><label>Year of passing</label><input id="eSslcYear" placeholder="e.g. 2023" value="${escapeAttr(r.edu.sslcYear)}" /></div>
              <div class="form-group"><label>Percentage / CGPA</label><input id="eSslcScore" placeholder="e.g. 86%" value="${escapeAttr(r.edu.sslcScore)}" /></div>
            </div>
          </div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">PUC / Diploma (Class 12)</div>
            <div class="form-row">
              <div class="form-group"><label>College / institution</label><input id="ePucCollege" placeholder="College name" value="${escapeAttr(r.edu.pucCollege)}" /></div>
              <div class="form-group"><label>Stream / branch</label><input id="ePucStream" placeholder="e.g. PCMB / PCMC" value="${escapeAttr(r.edu.pucStream)}" /></div>
              <div class="form-group"><label>Board</label><input id="ePucBoard" placeholder="e.g. KSEAB / CBSE" value="${escapeAttr(r.edu.pucBoard)}" /></div>
              <div class="form-group"><label>Year of passing</label><input id="ePucYear" placeholder="e.g. 2025" value="${escapeAttr(r.edu.pucYear)}" /></div>
              <div class="form-group"><label>Percentage / CGPA</label><input id="ePucScore" placeholder="e.g. 90%" value="${escapeAttr(r.edu.pucScore)}" /></div>
            </div>
          </div>
          <div class="rb-edu-box">
            <div class="rb-edu-label">Degree (B.E. / B.Tech)</div>
            <div class="form-row">
              <div class="form-group"><label>Degree</label><input id="eDegName" placeholder="e.g. B.E." value="${escapeAttr(r.edu.degName)}" /></div>
              <div class="form-group"><label>College name</label><input id="eDegCollege" placeholder="College name" value="${escapeAttr(r.edu.degCollege)}" /></div>
              <div class="form-group"><label>Branch / specialisation</label><input id="eDegBranch" placeholder="e.g. ECE / CSE" value="${escapeAttr(r.edu.degBranch)}" /></div>
              <div class="form-group"><label>Start year</label><input id="eDegStart" placeholder="e.g. 2025" value="${escapeAttr(r.edu.degStart)}" /></div>
              <div class="form-group"><label>End year</label><input id="eDegEnd" placeholder="e.g. 2029" value="${escapeAttr(r.edu.degEnd)}" /></div>
              <div class="form-group"><label>CGPA / percentage</label><input id="eDegScore" placeholder="e.g. 7.5" value="${escapeAttr(r.edu.degScore)}" /></div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="rb-card-head">
            <div><h3>Technical skills</h3><p class="card-sub">Add one skill per row — just the name. They print as a comma-separated list.</p></div>
            <button type="button" class="btn btn-outline btn-sm" id="addSkillBtn">+ Add skill</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${r.skillList.length === 0 ? `<p class="card-sub">No skills added yet. Click "+ Add skill".</p>` : r.skillList.map((skill, idx) => `
              <div class="rb-entry">
                <div class="rb-entry-head"><span>ENTRY ${idx + 1}</span><button type="button" class="rb-del-btn" data-del-skill="${idx}" title="Delete skill">${ICONS.trash}</button></div>
                <div class="form-group"><label>Skill name</label><input type="text" value="${escapeAttr(skill)}" placeholder="e.g. Python" data-skill-idx="${idx}" /></div>
              </div>
            `).join("")}
          </div>
        </div>
        ${entryCardHtml("projectList", "Project name", "e.g. Smart Agriculture System", "Describe what you built, tools used and result...", "Add project", "Projects", "One project per entry.")}
        ${entryCardHtml("internshipList", "Internship (organisation and role)", "e.g. Technical Intern – Company Name", "What you worked on and learned...", "Add internship", "Internship experience", "Write your internship in your own words.")}
        ${entryCardHtml("workList", "Role and organisation", "e.g. Team Lead – Organisation", "Your responsibilities and contributions...", "Add experience", "Work experience", "Any part-time, freelance or full-time work.")}
        ${entryCardHtml("certList", "Certification", "e.g. NPTEL Course, 2026", "Key skills or outcomes...", "Add certification", "Certifications", "Add as many as you like.")}
        ${entryCardHtml("hackList", "Hackathon", "e.g. National Hackathon 2026", "Problem solved and outcome...", "Add hackathon", "Hackathons", "Include hackathons and competitions.")}
        ${entryCardHtml("activityList", "Activity / Role", "e.g. College Club Lead", "Describe your role and impact...", "Add activity", "Activities and positions of responsibility", "Clubs, volunteering or campus activities.")}
        <div class="card">
          <h3>Languages known</h3>
          <div class="rb-lang-row">
            <input type="text" id="langInput" placeholder="e.g. English, Kannada, Hindi" />
            <button type="button" class="btn btn-primary btn-sm" id="addLangBtn">+</button>
          </div>
          <div class="tags" style="margin-top:4px">
            ${r.langList.length === 0 ? `<span class="card-sub">Nothing added yet.</span>` : r.langList.map((l, i) => `<span class="rb-chip">${escapeAttr(l)} <button type="button" data-del-lang="${i}">×</button></span>`).join("")}
          </div>
        </div>
        <div class="card">
          <h3>Additional information</h3>
          <div class="form-group"><textarea id="rAdditional" rows="3" placeholder="Anything else a recruiter should know...">${escapeAttr(r.additional)}</textarea></div>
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
    rName: v => r.name = v, rEmail: v => r.email = v, rPhone: v => r.phone = v,
    rLoc: v => r.location = v, rLinked: v => r.linkedin = v, rGit: v => r.github = v,
    rObj: v => r.objective = v, rAdditional: v => r.additional = v,
    eSslcSchool: v => r.edu.sslcSchool = v, eSslcBoard: v => r.edu.sslcBoard = v, eSslcYear: v => r.edu.sslcYear = v, eSslcScore: v => r.edu.sslcScore = v,
    ePucCollege: v => r.edu.pucCollege = v, ePucStream: v => r.edu.pucStream = v, ePucBoard: v => r.edu.pucBoard = v, ePucYear: v => r.edu.pucYear = v, ePucScore: v => r.edu.pucScore = v,
    eDegName: v => r.edu.degName = v, eDegCollege: v => r.edu.degCollege = v, eDegBranch: v => r.edu.degBranch = v, eDegStart: v => r.edu.degStart = v, eDegEnd: v => r.edu.degEnd = v, eDegScore: v => r.edu.degScore = v
  };
  Object.entries(bindIds).forEach(([id, setter]) => {
    document.getElementById(id)?.addEventListener("input", e => { setter(e.target.value); drawResumePreview(); });
  });

  document.getElementById("rTemplate").addEventListener("change", e => { r.template = e.target.value; drawResumePreview(); });
  document.getElementById("addSkillBtn").addEventListener("click", () => { r.skillList.push(""); renderResume(); });
  root.querySelectorAll("[data-skill-idx]").forEach(el => el.addEventListener("input", () => { r.skillList[Number(el.dataset.skillIdx)] = el.value; drawResumePreview(); }));
  root.querySelectorAll("[data-del-skill]").forEach(el => el.addEventListener("click", () => { r.skillList.splice(Number(el.dataset.delSkill), 1); renderResume(); }));
  root.querySelectorAll("[data-add-entry]").forEach(el => el.addEventListener("click", () => { r[el.dataset.addEntry].push({ title: "", desc: "" }); renderResume(); }));
  root.querySelectorAll("[data-del-entry]").forEach(el => el.addEventListener("click", () => { const [k, i] = el.dataset.delEntry.split(":"); r[k].splice(Number(i), 1); renderResume(); }));
  root.querySelectorAll("[data-entry-field]").forEach(el => el.addEventListener("input", () => { const [k, i, f] = el.dataset.entryField.split(":"); r[k][Number(i)][f] = el.value; drawResumePreview(); }));
  root.querySelectorAll("[data-del-lang]").forEach(el => el.addEventListener("click", () => { r.langList.splice(Number(el.dataset.delLang), 1); renderResume(); }));

  const addLang = () => {
    const input = document.getElementById("langInput");
    input.value.split(",").map(s => s.trim()).filter(Boolean).forEach(item => { if (!r.langList.includes(item)) r.langList.push(item); });
    input.value = "";
    renderResume();
  };
  document.getElementById("addLangBtn").addEventListener("click", addLang);
  document.getElementById("langInput").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addLang(); } });
  document.getElementById("clearResumeBtn").addEventListener("click", () => { state.resume = {}; localStorage.removeItem("cc_resume"); renderResume(); showToast("Resume cleared"); });
  document.getElementById("printResumeBtn").addEventListener("click", () => window.print());
  document.getElementById("saveResumeBtn").addEventListener("click", () => { saveState(); showToast("Resume saved"); });

  drawResumePreview();
}

function drawResumePreview() {
  const r = state.resume;
  const preview = document.getElementById("resumePreview");
  if (!preview) return;
  preview.className = `resume-preview ${r.template === "modern" ? "tpl-modern" : r.template === "classic" ? "tpl-classic" : ""}`;

  const renderSection = (heading, arr) => {
    const valid = (arr || []).filter(x => (x.title || "").trim() || (x.desc || "").trim());
    if (!valid.length) return "";
    return `<div class="rp-section"><h4>${heading}</h4>${valid.map(item => `<div class="rp-item">${item.title ? `<strong>${escapeAttr(item.title)}</strong>` : ""}${item.desc ? `<ul>${item.desc.split("\n").map(l => l.trim()).filter(Boolean).map(l => `<li>${escapeAttr(l)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>`;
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
  const hasContent = r.name || contactLine1 || r.objective || eduHtml || cleanSkills ||
    r.projectList.length || r.internshipList.length || r.workList.length ||
    r.certList.length || r.hackList.length || r.activityList.length ||
    r.langList.length || r.additional;

  if (!hasContent) {
    preview.innerHTML = `<div class="rp-empty">Start filling out the form on the left to see your live ATS-friendly resume preview here.</div>`;
    return;
  }

  preview.innerHTML = `
    ${r.name ? `<h2>${escapeAttr(r.name.toUpperCase())}</h2>` : ""}
    ${contactLine1 || contactLine2 ? `<div class="resume-contact">${contactLine1}${contactLine2 ? `<br/>${contactLine2}` : ""}</div>` : ""}
    ${r.objective ? `<div class="rp-section"><h4>Career Objective</h4><p>${escapeAttr(r.objective)}</p></div>` : ""}
    ${eduHtml ? `<div class="rp-section"><h4>Education</h4>${eduHtml}</div>` : ""}
    ${cleanSkills ? `<div class="rp-section"><h4>Technical Skills</h4><p>${escapeAttr(cleanSkills)}</p></div>` : ""}
    ${renderSection("Projects", r.projectList)}
    ${renderSection("Internship Experience", r.internshipList)}
    ${renderSection("Work Experience", r.workList)}
    ${renderSection("Certifications", r.certList)}
    ${renderSection("Hackathons", r.hackList)}
    ${renderSection("Activities & Responsibility", r.activityList)}
    ${r.langList.length ? `<div class="rp-section"><h4>Languages Known</h4><p>${r.langList.map(escapeAttr).join(", ")}</p></div>` : ""}
    ${r.additional ? `<div class="rp-section"><h4>Additional Information</h4><p>${escapeAttr(r.additional)}</p></div>` : ""}
  `;
}