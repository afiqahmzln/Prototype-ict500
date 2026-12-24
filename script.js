function go(screenId) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.remove("active");
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
}

// Skrin 1: Kemas kini status 48-Hour Price Lock & Price Drop Alert
function updateS1Status() {
  const lockOn = document.getElementById("lockToggle")?.checked;
  const alertOn = document.getElementById("alertToggle")?.checked;
  const statusEl = document.getElementById("s1Status");
  if (!statusEl) return;

  const active = [];
  if (lockOn) active.push("48h Price Lock (RM 10)");
  if (alertOn) active.push("Price Drop Alert ON");

  statusEl.innerText = active.length === 0
    ? "Status: Ready to compare"
    : "Status: " + active.join(" • ");
}

// Skrin 3: Butang Reserve Now (No Full Payment)
function reserveNow() {
  const statusEl = document.getElementById("reserveStatus");
  if (!statusEl) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  statusEl.innerText = `Reservation: LOCKED (Hold 48h, RM 0 full payment) • ${timeStr}`;
}

// Skrin 4: Kira semula Remaining Balance & status bajet
function updateBudget() {
  const cap = Number(document.getElementById("budgetCap")?.value) || 0;
  const spend = Number(document.getElementById("estSpend")?.value) || 0;
  const reserve = Number(document.getElementById("emgReserve")?.value) || 0;
  const remaining = cap - spend - reserve;

  const balEl = document.getElementById("remainingBal");
  const statusEl = document.getElementById("budgetStatus");

  if (balEl) balEl.innerText = `RM ${remaining}`;
  if (statusEl) {
    const flag = remaining < 0 ? "Over Reserve" : "Budget OK";
    statusEl.innerText = `${flag} • Family Check-In: ON (Auto-notify Ibu & Ayah on arrival)`;
  }
}

// Skrin 4: Toggle Live Location Share (Simulated)
function toggleLiveLocation() {
  const isSharing = document.getElementById("liveLocToggle")?.checked;
  const statusBox = document.getElementById("liveLocStatus");
  if (!statusBox) return;

  if (isSharing) {
    statusBox.innerText = "Status: Live location ACTIVE — Shared with Family (Demo)";
    statusBox.style.borderColor = "#000";
    statusBox.style.fontWeight = "600";
  } else {
    statusBox.innerText = "Status: Location sharing is OFF";
    statusBox.style.borderColor = "#666";
    statusBox.style.fontWeight = "400";
  }
}

// Skrin 4: Butang Send Quick Check-In Pin
function sendCheckInPin() {
  const statusBox = document.getElementById("liveLocStatus");
  if (!statusBox) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  statusBox.innerText = `Status: Check-in pin sent at ${timeStr} (DMK Airport, Gate 4)`;
  statusBox.style.borderColor = "#000";
  statusBox.style.fontWeight = "600";
}

// Sambungkan semua listener automatik bila page siap load
document.addEventListener("DOMContentLoaded", () => {
  const lockToggle = document.getElementById("lockToggle");
  const alertToggle = document.getElementById("alertToggle");
  if (lockToggle) lockToggle.addEventListener("change", updateS1Status);
  if (alertToggle) alertToggle.addEventListener("change", updateS1Status);

  ["budgetCap", "estSpend", "emgReserve"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener("input", updateBudget);
  });

  updateS1Status();
  updateBudget();
});
