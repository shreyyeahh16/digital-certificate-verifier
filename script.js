const STORAGE_KEY = "digital_certificates_v1";
let currentCertId = "";

const DEFAULT_SEED = [
  {
    id: "CERT-2026-001",
    recipient: "Aarav Sharma",
    course: "Git & GitHub Workshop",
    issuer: "KSIT Dept. of CSE",
    date: "2026-12-10"
  }
];

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

async function loadCertificates() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (saved.length > 0) return saved;

  try {
    const res = await fetch("certificates.json");
    const seed = await res.json();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  } catch (err) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SEED));
    return DEFAULT_SEED;
  }
}

function generateCertId() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CERT-${year}-${random}`;
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === tabId);
  });
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchTab(btn.dataset.tab);
    if (btn.dataset.tab === "registry-tab") renderRegistry();
  });
});

async function renderRegistry() {
  const certs = await loadCertificates();
  document.getElementById("count-badge").textContent = certs.length;
  const tbody = document.getElementById("registry-body");
  tbody.innerHTML = "";

  certs.slice().reverse().forEach((c) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="id-mono">${c.id}</td>
      <td>${c.recipient}</td>
      <td>${c.course}</td>
      <td>${c.date}</td>
      <td><button type="button" class="btn btn-secondary btn-sm" data-verify-id="${c.id}">Verify</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("[data-verify-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.verifyId;
      document.getElementById("verify-id").value = id;
      switchTab("verify-tab");
      verifyById(id);
    });
  });
}

// Issue Certificate
document.getElementById("cert-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const recipient = document.getElementById("recipient").value.trim();
  const course = document.getElementById("course").value.trim();
  const issuer = document.getElementById("issuer").value.trim();
  const date = document.getElementById("issue-date").value;

  if (!recipient || !course || !date) return;

  const certs = await loadCertificates();
  const newCert = {
    id: generateCertId(),
    recipient,
    course,
    issuer: issuer || "KSIT Dept. of CSE",
    date
  };

  certs.push(newCert);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(certs));
  currentCertId = newCert.id;

  document.getElementById("issued-placeholder").classList.add("hidden");
  document.getElementById("cert-preview").classList.remove("hidden");
  document.getElementById("prev-id").textContent = newCert.id;
  document.getElementById("prev-name").textContent = newCert.recipient;
  document.getElementById("prev-course").textContent = newCert.course;
  document.getElementById("prev-issuer").textContent = newCert.issuer;
  document.getElementById("prev-date").textContent = newCert.date;

  const qrDiv = document.getElementById("qrcode");
  qrDiv.innerHTML = "";
  new QRCode(qrDiv, {
    text: newCert.id,
    width: 96,
    height: 96
  });

  renderRegistry();
  showToast(`Certificate ${newCert.id} issued!`);
  e.target.reset();
  document.getElementById("issuer").value = issuer || "KSIT Dept. of CSE";
});

document.getElementById("copy-id-btn").addEventListener("click", () => {
  if (!currentCertId) return;
  navigator.clipboard.writeText(currentCertId);
  showToast(`Copied ${currentCertId}`);
});

document.getElementById("print-cert-btn").addEventListener("click", () => {
  window.print();
});

async function verifyById(rawId) {
  const inputId = rawId.trim().toUpperCase();
  const certs = await loadCertificates();
  const found = certs.find((c) => c.id.toUpperCase() === inputId);
  const resultDiv = document.getElementById("verify-result");

  if (found) {
    resultDiv.innerHTML = `
      <div class="result-box result-valid">
        <div class="result-title">✓ VALID CERTIFICATE</div>
        <div class="result-grid">
          <div><span class="cert-meta-label">CERTIFICATE ID</span><p class="id-mono">${found.id}</p></div>
          <div><span class="cert-meta-label">ISSUE DATE</span><p>${found.date}</p></div>
          <div><span class="cert-meta-label">RECIPIENT</span><p><strong>${found.recipient}</strong></p></div>
          <div><span class="cert-meta-label">COURSE / EVENT</span><p>${found.course}</p></div>
        </div>
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div class="result-box result-invalid">
        <div class="result-title">✕ INVALID CERTIFICATE</div>
        <p>No certificate was found matching ID: <strong class="id-mono">${inputId}</strong></p>
      </div>
    `;
  }
}

document.getElementById("verify-form").addEventListener("submit", (e) => {
  e.preventDefault();
  verifyById(document.getElementById("verify-id").value);
});

document.getElementById("try-sample-btn").addEventListener("click", () => {
  document.getElementById("verify-id").value = "CERT-2026-001";
  verifyById("CERT-2026-001");
});

document.getElementById("clear-search-btn").addEventListener("click", renderRegistry);

// Initialize count on load
renderRegistry();
