import { state, saveState, showToast, escapeAttr } from "./state.js";

const ACCOUNTS_KEY = "cc_google_accounts";

const DEFAULT_ACCOUNTS = [
  { name: "Keerthana KM", email: "keerthana.ece@college.edu", color: "#2563eb" },
  { name: "Student Account", email: "student.career@gmail.com", color: "#7c3aed" }
];

function getSavedAccounts() {
  try {
    const raw = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "null");
    if (Array.isArray(raw) && raw.length > 0) return raw;
  } catch (_) {}
  return DEFAULT_ACCOUNTS.slice();
}

function setSavedAccounts(list) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
}

function openGoogleAccountModal(onSelectAccount) {
  document.getElementById("googleAccountModal")?.remove();

  let accounts = getSavedAccounts();

  const modal = document.createElement("div");
  modal.id = "googleAccountModal";
  modal.className = "g-modal-backdrop";

  const renderModalContent = (showAddForm = false) => {
    modal.innerHTML = `
      <div class="g-modal-card" role="dialog" aria-modal="true" aria-labelledby="gModalTitle">
        <div class="g-modal-head">
          <div class="g-modal-title" id="gModalTitle">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.4 4.3-17.7 10.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/>
            </svg>
            <span>Choose an account</span>
          </div>
          <button type="button" class="icon-btn" id="closeGModalBtn" title="Close">✕</button>
        </div>
        <p class="g-modal-sub">to continue to CareerConnect</p>

        <div class="g-account-list">
          ${accounts.map((acc, idx) => `
            <button type="button" class="g-account-item" data-g-idx="${idx}">
              <span class="g-acc-avatar" style="background:${escapeAttr(acc.color || "#2563eb")}">${escapeAttr((acc.name[0] || "G").toUpperCase())}</span>
              <span class="g-acc-info">
                <span class="g-acc-name">${escapeAttr(acc.name)}</span>
                <span class="g-acc-email">${escapeAttr(acc.email)}</span>
              </span>
            </button>
          `).join("")}

          <button type="button" class="g-account-item" id="showAddGAccountBtn">
            <span class="g-acc-avatar" style="background:#f1f5f9;color:#334155;border:1px solid #cbd5e1">+</span>
            <span class="g-acc-info">
              <span class="g-acc-name">Use another account</span>
              <span class="g-acc-email">Add a Google account to this list</span>
            </span>
          </button>
        </div>

        ${showAddForm ? `
          <form class="g-add-box" id="addGAccountForm">
            <div class="form-group">
              <label for="newGName">Account name</label>
              <input type="text" id="newGName" placeholder="Your full name" required />
            </div>
            <div class="form-group">
              <label for="newGEmail">Google email</label>
              <input type="email" id="newGEmail" placeholder="name@gmail.com" required />
            </div>
            <div style="display:flex;gap:8px;justify-content:flex-end">
              <button type="button" class="btn btn-outline btn-sm" id="cancelAddGBtn">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Add &amp; Continue</button>
            </div>
          </form>
        ` : ""}
      </div>
    `;

    modal.querySelectorAll("[data-g-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = accounts[Number(btn.dataset.gIdx)];
        modal.remove();
        onSelectAccount(chosen);
      });
    });

    modal.querySelector("#closeGModalBtn")?.addEventListener("click", () => modal.remove());

    modal.querySelector("#showAddGAccountBtn")?.addEventListener("click", () => {
      renderModalContent(!showAddForm);
    });

    modal.querySelector("#cancelAddGBtn")?.addEventListener("click", () => {
      renderModalContent(false);
    });

    modal.querySelector("#addGAccountForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("newGName").value.trim();
      const email = document.getElementById("newGEmail").value.trim();
      if (!name || !email) return;
      const colors = ["#2563eb", "#7c3aed", "#059669", "#d97706", "#e11d48"];
      const created = { name, email, color: colors[accounts.length % colors.length] };
      accounts = [created, ...accounts.filter(a => a.email !== email)];
      setSavedAccounts(accounts);
      modal.remove();
      onSelectAccount(created);
    });
  };

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.remove();
  });

  renderModalContent(false);
  document.body.appendChild(modal);
}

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
    openGoogleAccountModal(acc => {
      state.user = {
        name: acc.name,
        email: acc.email,
        branch: state.profile.branch || "ECE",
        year: state.profile.year || "2029",
        isAdmin: acc.email === "admin@careerconnect.in"
      };
      state.profile = { ...state.profile, name: acc.name, email: acc.email };
      localStorage.setItem("cc_user", JSON.stringify(state.user));
      saveState();
      onEnterApp("home");
      showToast(`Signed in with Google as ${acc.name}`);
    });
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