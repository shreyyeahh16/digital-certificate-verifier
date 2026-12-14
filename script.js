const STORAGE_KEY = "digital_certificates_v1";

// Load certificates from localStorage + seed from certificates.json
async function loadCertificates() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (saved.length > 0) return saved;

  try {
    const res = await fetch("certificates.json");
    const seed = await res.json();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  } catch (err) {
    return saved;
  }
}

function generateCertId() {
  const year = new Date().getFullYear();
  const random = Math.floor(100 + Math.random() * 900);
  const stamp = String(Date.now()).slice(-3);
  return `CERT-${year}-${random}${stamp}`;
}

// Issue Certificate
document.getElementById("cert-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const recipient = document.getElementById("recipient").value.trim();
  const course = document.getElementById("course").value.trim();
  const date = document.getElementById("issue-date").value;

  if (!recipient || !course || !date) return;

  const certs = await loadCertificates();
  const newCert = {
    id: generateCertId(),
    recipient,
    course,
    date
  };

  certs.push(newCert);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(certs));

  document.getElementById("issued-output").innerHTML = `
    <p style="color:#4ade80; font-weight:bold;">Certificate Issued!</p>
    <p><strong>ID:</strong> ${newCert.id}</p>
    <p><strong>Recipient:</strong> ${newCert.recipient}</p>
    <p><strong>Course:</strong> ${newCert.course}</p>
    <p><strong>Date:</strong> ${newCert.date}</p>
  `;

  const qrDiv = document.getElementById("qrcode");
  qrDiv.innerHTML = "";
  new QRCode(qrDiv, {
    text: newCert.id,
    width: 140,
    height: 140
  });

  e.target.reset();
});

// Verify Certificate
document.getElementById("verify-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const inputId = document.getElementById("verify-id").value.trim().toUpperCase();
  const certs = await loadCertificates();
  const found = certs.find((c) => c.id.toUpperCase() === inputId);

  const resultDiv = document.getElementById("verify-result");
  if (found) {
    resultDiv.innerHTML = `
      <div style="background:#0f2e1f; border:1px solid #22c55e; padding:14px; border-radius:8px;">
        <p style="color:#4ade80; font-weight:bold; margin:0 0 8px;">VALID CERTIFICATE</p>
        <p style="margin:4px 0;"><strong>ID:</strong> ${found.id}</p>
        <p style="margin:4px 0;"><strong>Recipient:</strong> ${found.recipient}</p>
        <p style="margin:4px 0;"><strong>Course:</strong> ${found.course}</p>
        <p style="margin:4px 0;"><strong>Issued On:</strong> ${found.date}</p>
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div style="background:#3a1618; border:1px solid #ef4444; padding:14px; border-radius:8px;">
        <p style="color:#f87171; font-weight:bold; margin:0;">INVALID CERTIFICATE</p>
        <p style="margin:6px 0 0;">No certificate found with ID: <strong>${inputId}</strong></p>
      </div>
    `;
  }
});