const startYear = 2025;

// URL trigger của bạn
const API =
  "https://script.google.com/macros/s/AKfycby--ddCB6aV03kiqiwyB_l4wXVZd63qYeiKALzeTSjHwh1MHqqdH9jRiVFDvrMQF8aeCg/exec";

let selectedMonth = null;
let selectedYear = null;

document.addEventListener("DOMContentLoaded", () => {
  generateYearDropdown();

  document.getElementById("run_button").onclick = trigger;
});

function generateYearDropdown() {
  const container = document.getElementById("year_choose");

  const select = document.createElement("select");

  const currentYear = new Date().getFullYear();

  for (let y = startYear; y <= currentYear + 3; y++) {
    const option = document.createElement("option");
    option.value = y;
    option.textContent = y;
    select.appendChild(option);
  }

  select.value = currentYear;

  container.innerHTML = "";
  container.appendChild(select);

  selectedYear = currentYear;

  generateMonths(currentYear);

  select.onchange = function () {
    selectedYear = parseInt(this.value);

    generateMonths(selectedYear);
  };
}

function generateMonths(year) {
  const container = document.getElementById("tab_layout");

  container.innerHTML = "";

  const now = new Date();

  let maxMonth = 12;

  if (year === now.getFullYear()) {
    maxMonth = now.getMonth() + 1;
  }

  for (let m = 1; m <= maxMonth; m++) {
    const btn = document.createElement("button");

    btn.textContent = `T${m}/${year.toString().slice(-2)}`;

    btn.onclick = function () {
      document
        .querySelectorAll("#tab_layout button")
        .forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");

      selectedMonth = m;
    };

    container.appendChild(btn);

    if (m === maxMonth) {
      btn.click();
    }
  }
}

async function trigger() {
  if (!selectedMonth) {
    alert("Chưa chọn tháng");

    return;
  }

  const status = document.getElementById("status");

  status.innerHTML = "Đang chạy...";

  try {
    const response = await fetch(
      `${API}?month=${selectedMonth}&year=${selectedYear}&run=true`,
    );

    const text = await response.text();

    status.innerHTML = "✅ Thành công<br><br>" + text;
  } catch (e) {
    status.innerHTML = "❌ " + e.message;
  }
}
