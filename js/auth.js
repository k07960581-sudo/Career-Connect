import { state, saveState, showToast } from "./state.js";

export function initAuth(onEnterApp) {
  document.querySelectorAll(".auth-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.authTab;
      document.getElementById("signinForm").classList.toggle("hidden", mode !== "signin");
      document.getElementById("signupForm").classList.toggle("hidden", mode !== "signup");
    });
  });

  document.getElementById("signupForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const branch = document.getElementById("signupBranch").value;
    const year = document.getElementById("signupYear").value;
    state.user = { name, email, branch, year, isAdmin: false };
    state.profile = { ...state.profile, name, email, branch, year };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    saveState();
    onEnterApp("home");
    showToast(`Account created. Welcome, ${name}`);
  });

  document.getElementById("signinForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("signinEmail").value.trim();
    const name = email.split("@")[0];
    state.user = {
      name,
      email,
      branch: state.profile.branch || "ECE",
      year: state.profile.year || "2029",
      isAdmin: email === "admin@careerconnect.in"
    };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    onEnterApp("home");
    showToast(`Welcome back, ${name}`);
  });

  document.getElementById("googleAuthBtn").addEventListener("click", () => {
    const email = prompt("Enter your Google email (demo mode):", "student@gmail.com");
    if (!email) return;
    const name = email.split("@")[0];
    state.user = {
      name,
      email,
      branch: state.profile.branch || "ECE",
      year: state.profile.year || "2029",
      isAdmin: email === "admin@careerconnect.in"
    };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    onEnterApp("home");
    showToast(`Signed in with Google as ${name}`);
  });

  document.getElementById("guestContinueBtn").addEventListener("click", () => {
    state.user = { name: "Guest Student", email: "guest@careerconnect.in", branch: "ECE", year: "2029", isAdmin: false };
    localStorage.setItem("cc_user", JSON.stringify(state.user));
    onEnterApp("home");
  });

  document.getElementById("logoutBtnSide").addEventListener("click", () => {
    clearInterval(state.quizTimer);
    localStorage.removeItem("cc_user");
    state.user = null;
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("authScreen").classList.remove("hidden");
  });
}