export const state = {
  user: JSON.parse(localStorage.getItem("cc_user") || "null"),
  profile: JSON.parse(localStorage.getItem("cc_profile") || "{}"),
  bookmarks: JSON.parse(localStorage.getItem("cc_bookmarks") || "[]"),
  applications: JSON.parse(localStorage.getItem("cc_applications") || "[]"),
  completedTopics: JSON.parse(localStorage.getItem("cc_gate_topics") || "[]"),
  gateAttempts: JSON.parse(localStorage.getItem("cc_gate_attempts") || "[]"),
  aptAttempts: JSON.parse(localStorage.getItem("cc_apt_attempts") || "[]"),
  adminTab: "analytics",
  activeBranch: null,
  activeSubject: null,
  activeConcept: null,
  activeQuiz: null,
  quizTimer: null,
  resume: JSON.parse(localStorage.getItem("cc_resume") || "{}")
};

export function saveState() {
  localStorage.setItem("cc_profile", JSON.stringify(state.profile));
  localStorage.setItem("cc_bookmarks", JSON.stringify(state.bookmarks));
  localStorage.setItem("cc_applications", JSON.stringify(state.applications));
  localStorage.setItem("cc_gate_topics", JSON.stringify(state.completedTopics));
  localStorage.setItem("cc_gate_attempts", JSON.stringify(state.gateAttempts));
  localStorage.setItem("cc_apt_attempts", JSON.stringify(state.aptAttempts));
  localStorage.setItem("cc_resume", JSON.stringify(state.resume));
}

export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}

export function escapeAttr(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}