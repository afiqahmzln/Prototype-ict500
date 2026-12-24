function go(screenId) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.remove("active");
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }

  const order = ["s1", "s2", "s3", "s4"];
  const idx = order.indexOf(screenId);
  document.querySelectorAll(".tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === idx);
  });
}

function updateBudget() {
  const cap = Number(document.getElementById("budgetCap")?.value) || 0;
  const spend = Number(document.getElementById("estSpend")?.value) || 0;
  const reserve = Number(document.getElementById("emgReserve")?.value) || 0;
  const remaining = cap - spend - reserve;

  const balEl = document.getElementById("remainingBal");
  const statusEl = document.getElementById("budgetStatus");

  if (balEl) {
    balEl.innerText = `RM ${remaining}`;
  }

  if (statusEl) {
    const flag = remaining < 0 ? "Over Reserve" : "Budget OK";
    statusEl.innerText = `${flag} • Family Check-In: ON (Auto-notify Ibu & Ayah on arrival)`;
  }
}

function toggleLiveLocation() {
  const isSharing = document.getElementById("liveLocToggle").checked;
  const statusBox = document.getElementById("liveLocStatus");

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

function sendCheckInPin() {
  const statusBox = document.getElementById("liveLocStatus");
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  statusBox.innerText = `Status: Check-in pin sent at ${timeStr} (DMK Airport, Gate 4)`;
  statusBox.style.borderColor = "#000";
  statusBox.style.fontWeight = "600";
}
