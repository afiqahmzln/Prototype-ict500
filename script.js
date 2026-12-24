function go(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('n-' + id).classList.add('active');
}

const lockToggle = document.getElementById('lockToggle');
const alertToggle = document.getElementById('alertToggle');
const s1Status = document.getElementById('s1Status');

function updateFlags() {
  const parts = [];
  if (lockToggle.checked) parts.push('48h Price Lock ON');
  if (alertToggle.checked) parts.push('Drop Alert ON');
  s1Status.textContent = 'Status: ' + (parts.length ? parts.join(' • ') : 'Ready to compare');
}

lockToggle.addEventListener('change', updateFlags);
alertToggle.addEventListener('change', updateFlags);

function reserveNow() {
  document.getElementById('reserveStatus').textContent =
    'Reservation: Locked for 48h (Pay later enabled)';
}

const budgetCap = document.getElementById('budgetCap');
const estSpend = document.getElementById('estSpend');
const emgReserve = document.getElementById('emgReserve');
const remainingBal = document.getElementById('remainingBal');
const budgetStatus = document.getElementById('budgetStatus');

function calcBudget() {
  const cap = Number(budgetCap.value) || 0;
  const spend = Number(estSpend.value) || 0;
  const reserve = Number(emgReserve.value) || 0;
  const balance = cap - spend - reserve;

  remainingBal.textContent = 'RM ' + balance;

  if (balance < 0) {
    budgetStatus.textContent = 'Warning: Over budget! • Family Check-In: ON';
  } else {
    budgetStatus.textContent = 'Budget OK • Family Check-In: ON (Auto-notify Ibu & Ayah on arrival)';
  }
}

budgetCap.addEventListener('input', calcBudget);
estSpend.addEventListener('input', calcBudget);
emgReserve.addEventListener('input', calcBudget);

.safety-box {
  border: 1px solid #000;
  padding: 12px;
  margin-top: 12px;
  background: #fff;
}

.safety-box h4 {
  margin: 0 0 6px 0;
  font-size: 14px;
}

.location-text {
  font-size: 13px;
  margin: 0 0 10px 0;
}

.toggle-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  margin-bottom: 10px;
  cursor: pointer;
}

.btn-secondary {
  width: 100%;
  padding: 8px;
  border: 1px solid #000;
  background: #f3f3f3;
  cursor: pointer;
  font-weight: 600;
  margin-bottom: 10px;
}

.status-box {
  border: 1px dashed #666;
  padding: 8px;
  font-size: 12px;
  color: #333;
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
