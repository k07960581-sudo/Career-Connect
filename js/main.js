import { ICONS } from "./icons.js";
import { state, saveState, showToast } from "./state.js";
import { initAuth } from "./auth.js";
import { renderHome } from "./home.js";
import { renderCompanies } from "./companies.js";
import { renderInternships } from "./internships.js";
import { renderPlacements } from "./placements.js";
import { renderScholarships } from "./scholarships.js";
import { renderCourses } from "./courses.js";
import { renderAptitude } from "./aptitude.js";
import { renderGate } from "./gate-preparation.js";
import { renderResume } from "./resume-builder.js";
import { renderProfile, renderApplications, renderBookmarks, renderNotifications, renderFaq, renderContact } from "./profile.js";
import { renderAdmin } from "./admin.js";

const WORKSPACE_ROUTES = ["gate", "aptitude", "resume", "applications", "bookmarks", "notifications", "profile", "admin"];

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

function enterApp(initialRoute = "home") {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  const u = state.user || { name: "Student" };
  document.getElementById("userNameLabel").textContent = u.name;
  document.getElementById("userAvatar").textContent = (u.name[0] || "S").toUpperCase();
  navigate(initialRoute);
}

function navigate(route) {
  clearInterval(state.quizTimer);
  const r = (route || "home").replace("#", "");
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
  else if (r === "gate") { state.activeBranch = null; state.activeSubject = null; state.activeConcept = null; renderGate(); }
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
    if (document.querySelector('.side-link[data-route="bookmarks"].active')) renderBookmarks();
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

buildSidebar();
initAuth(enterApp);
if (state.user) enterApp("home");