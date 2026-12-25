import { ICONS } from "./icons.js";
import { state } from "./state.js";

export const COURSES = [
  { id: "c1", title: "NPTEL Online Certification Courses", provider: "IITs & IISc (NPTEL)", cat: "Engineering", mode: "Online", duration: "4–12 weeks · Free to learn", skills: ["Core Engineering", "CS", "ECE"], url: "https://nptel.ac.in" },
  { id: "c2", title: "CS50x Introduction to Computer Science", provider: "Harvard University (edX)", cat: "Programming", mode: "Online", duration: "12 weeks · Free to audit", skills: ["C", "Python", "Algorithms"], url: "https://cs50.harvard.edu" },
  { id: "c3", title: "Responsive Web Design", provider: "freeCodeCamp", cat: "Web Development", mode: "Online", duration: "Self-paced · Free", skills: ["HTML", "CSS", "Accessibility"], url: "https://www.freecodecamp.org" },
  { id: "c4", title: "ARM Education — Embedded Systems", provider: "ARM Education", cat: "Embedded Systems", mode: "Online", duration: "Self-paced · Free resources", skills: ["Embedded C", "ARM", "RTOS"], url: "https://www.arm.com/resources/education" }
];

export function renderCourses() {
  document.getElementById("publicMain").innerHTML = `
    <div class="container">
      <div class="eyebrow">COURSES &amp; CERTIFICATIONS</div>
      <h1 class="page-title">Learn the skills recruiters screen for</h1>
      <p class="page-subtitle">Direct links to official learning platforms including NPTEL, Harvard CS50x, freeCodeCamp and ARM Education.</p>
      <div class="grid-3">
        ${COURSES.map(c => `
          <div class="card">
            <div class="card-head">
              <div class="card-title-row">
                <div class="icon-box">${ICONS.book}</div>
                <div><div class="card-title">${c.title}</div><div class="card-sub">${c.provider}</div></div>
              </div>
              <button class="bookmark-btn ${state.bookmarks.includes(c.id) ? 'saved' : ''}" data-bookmark="${c.id}">${ICONS.bookmark}</button>
            </div>
            <div class="tags"><span class="tag tag-purple">${c.cat}</span><span class="tag tag-blue">${c.mode}</span></div>
            <div class="tags">${c.skills.map(s => `<span class="tag">${s}</span>`).join("")}</div>
            <div class="card-sub">${ICONS.clock} ${c.duration}</div>
            <a href="${c.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="margin-top:auto">Enrol on official site ↗</a>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}