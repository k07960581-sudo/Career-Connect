import { ICONS } from "./icons.js";
import { state, saveState, showToast, escapeAttr } from "./state.js";
import { INTERNSHIPS } from "./internships.js";
import { PLACEMENTS } from "./placements.js";
import { SCHOLARSHIPS } from "./scholarships.js";
import { COURSES } from "./courses.js";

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
    ["Do applications happen inside CareerConnect?", "No. Every listing links directly to the company's official career portal. Use Track to keep records inside My Applications."]
  ]}
];

export function renderProfile() {
  const u = state.user || { name: "", email: "", branch: "ECE", year: "2029" };
  const p = state.profile || {};
  document.getElementById("workspaceContent").innerHTML = `
    <div class="eyebrow">STUDENT PROFILE</div>
    <h1 class="page-title">Create or update your profile</h1>
    <form class="card" id="profileForm">
      <h3>Academic &amp; basic details</h3>
      <div class="form-row">
        <div class="form-group"><label>Full name</label><input id="pName" value="${escapeAttr(p.name || u.name)}" placeholder="Enter your full name" /></div>
        <div class="form-group"><label>Email</label><input id="pEmail" value="${escapeAttr(p.email || u.email)}" placeholder="you@college.edu" /></div>
        <div class="form-group"><label>Phone number</label><input id="pPhone" value="${escapeAttr(p.phone || "")}" placeholder="+91 ..." /></div>
        <div class="form-group"><label>College name</label><input id="pCollege" value="${escapeAttr(p.college || "")}" placeholder="Your college name" /></div>
        <div class="form-group"><label>University</label><input id="pUniv" value="${escapeAttr(p.univ || "")}" placeholder="e.g. VTU" /></div>
        <div class="form-group"><label>Branch</label><input id="pBranch" value="${escapeAttr(p.branch || u.branch || "")}" placeholder="e.g. ECE / CSE" /></div>
        <div class="form-group"><label>Current semester</label><input id="pSem" value="${escapeAttr(p.sem || "")}" placeholder="e.g. 3rd Semester" /></div>
        <div class="form-group"><label>Graduation year</label><input id="pYear" value="${escapeAttr(p.year || u.year || "")}" placeholder="e.g. 2029" /></div>
      </div>
      <h3 style="margin-top:8px">Career preferences</h3>
      <div class="form-group"><label>Career interests</label><input id="pInterests" value="${escapeAttr(p.interests || "")}" placeholder="e.g. Software development, Embedded Systems, VLSI" /></div>
      <div class="form-group"><label>Preferred job roles</label><input id="pRoles" value="${escapeAttr(p.roles || "")}" placeholder="e.g. SDE, Firmware Engineer" /></div>
      <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start">Save profile</button>
    </form>
  `;

  document.getElementById("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    state.profile = {
      name: document.getElementById("pName").value.trim(),
      email: document.getElementById("pEmail").value.trim(),
      phone: document.getElementById("pPhone").value.trim(),
      college: document.getElementById("pCollege").value.trim(),
      univ: document.getElementById("pUniv").value.trim(),
      branch: document.getElementById("pBranch").value.trim(),
      sem: document.getElementById("pSem").value.trim(),
      year: document.getElementById("pYear").value.trim(),
      interests: document.getElementById("pInterests").value.trim(),
      roles: document.getElementById("pRoles").value.trim()
    };
    if (state.profile.name && state.user) {
      state.user.name = state.profile.name;
      localStorage.setItem("cc_user", JSON.stringify(state.user));
      document.getElementById("userNameLabel").textContent = state.profile.name;
      document.getElementById("userAvatar").textContent = state.profile.name[0].toUpperCase();
    }
    saveState();
    showToast("Profile saved");
  });
}

export function renderApplications() {
  const apps = state.applications;
  const root = document.getElementById("workspaceContent");
  root.innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY APPLICATIONS</div><h1 class="page-title">Track every application in one place</h1></div>
    </div>
    <div class="grid-3" style="margin-bottom:22px">
      <div class="card"><div class="card-sub">IN PROGRESS</div><strong style="font-size:26px">${apps.filter(a => a.status === 'In Progress').length}</strong></div>
      <div class="card"><div class="card-sub">SHORTLISTED</div><strong style="font-size:26px">${apps.filter(a => a.status === 'Shortlisted').length}</strong></div>
      <div class="card"><div class="card-sub">PLANNING</div><strong style="font-size:26px">${apps.filter(a => a.status === 'Planning').length}</strong></div>
    </div>
    ${apps.length === 0 ? `<div class="empty-state"><h3>No applications tracked yet</h3><p>Click Track on any internship or placement to keep it here.</p></div>` : `
      <table class="data-table">
        <thead><tr><th>Role</th><th>Company</th><th>Status</th><th>Added</th><th></th></tr></thead>
        <tbody>${apps.map((a, i) => `<tr><td><strong>${escapeAttr(a.title)}</strong></td><td>${escapeAttr(a.company)}</td><td><span class="tag tag-purple">${a.status}</span></td><td>${a.date}</td><td><button class="btn-link" data-rm-app="${i}">Remove</button></td></tr>`).join("")}</tbody>
      </table>
    `}
  `;
  root.querySelectorAll("[data-rm-app]").forEach(btn => {
    btn.addEventListener("click", () => { state.applications.splice(Number(btn.dataset.rmApp), 1); saveState(); renderApplications(); });
  });
}

export function renderBookmarks() {
  const saved = [...INTERNSHIPS, ...PLACEMENTS, ...SCHOLARSHIPS, ...COURSES].filter(x => state.bookmarks.includes(x.id));
  const root = document.getElementById("workspaceContent");
  root.innerHTML = `
    <div class="section-head">
      <div><div class="eyebrow">MY BOOKMARKS</div><h1 class="page-title">Everything you saved</h1></div>
      <span class="tag tag-purple">${saved.length} saved</span>
    </div>
    ${saved.length === 0 ? `<div class="empty-state"><h3>Nothing saved yet</h3><p>Use the bookmark icon on any opportunity, scholarship or course.</p><br/><button class="btn btn-primary btn-sm" data-route="internships">Browse internships</button></div>` : `
      <div class="grid-3">${saved.map(item => `
        <div class="card">
          <div class="card-title">${escapeAttr(item.role || item.title)}</div>
          <div class="card-sub">${escapeAttr(item.company || item.provider)}</div>
          <button class="btn btn-outline btn-sm" data-bookmark="${item.id}">Remove bookmark</button>
        </div>
      `).join("")}</div>
    `}
  `;
}

export function renderNotifications() {
  document.getElementById("workspaceContent").innerHTML = `
    <div class="eyebrow">NOTIFICATIONS</div>
    <h1 class="page-title">Your alerts and reminders</h1>
    <div class="card" style="margin-bottom:20px">
      <h3>Notification preferences</h3>
      <div class="tags">${["Internship", "Placement", "Job", "Scholarship", "Course", "Aptitude", "GATE", "Deadline"].map(t => `<span class="badge-soft">${t}</span>`).join("")}</div>
    </div>
    <div class="empty-state"><h3>No notifications here</h3><p>New opportunities matching your department and deadline reminders will appear here.</p></div>
  `;
}

export function renderFaq() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container" style="max-width:860px">
      <div class="eyebrow">HELP CENTRE</div>
      <h1 class="page-title">Frequently asked questions</h1>
      <p class="page-subtitle">Everything about accounts, the resume builder, exam prep and tracking your applications.</p>
      ${FAQS.map(group => `
        <div style="margin-bottom:26px">
          <div class="eyebrow" style="margin-bottom:10px">${group.cat}</div>
          ${group.items.map(([q, a]) => `<div class="faq-item"><button class="faq-q"><span>${q}</span><span>+</span></button><div class="faq-a">${a}</div></div>`).join("")}
        </div>
      `).join("")}
    </div>
  `;
  document.querySelectorAll(".faq-q").forEach(btn => btn.addEventListener("click", () => btn.parentElement.classList.toggle("open")));
}

export function renderContact() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">CONTACT &amp; FEEDBACK</div>
      <h1 class="page-title">Tell us what needs fixing or what you need next</h1>
      <div class="grid-2" style="align-items:start">
        <form class="card" id="contactForm">
          <div class="form-row">
            <div class="form-group"><label>Name</label><input required value="${escapeAttr(state.user?.name || "")}" /></div>
            <div class="form-group"><label>Email</label><input type="email" required value="${escapeAttr(state.user?.email || "")}" /></div>
          </div>
          <div class="form-group"><label>Subject</label><input placeholder="Short summary" required /></div>
          <div class="form-group"><label>Message</label><textarea rows="5" placeholder="Describe your question or correction..." required></textarea></div>
          <button class="btn btn-primary">Send message</button>
        </form>
        <div class="card"><div class="icon-box">${ICONS.msg}</div><h3>Content corrections</h3><p class="card-sub">Found an outdated link? Include the company name and official portal URL.</p></div>
      </div>
    </div>
  `;
  document.getElementById("contactForm").addEventListener("submit", e => { e.preventDefault(); showToast("Message submitted. Thank you!"); e.target.reset(); });
}