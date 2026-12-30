// Used by current-date.html and today-clock.html
const MONTHS = ["January","February","March","April","May","June",
                "July","August","September","October","November","December"];
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const bandEl = document.getElementById("band");
const dayEl = document.getElementById("day");
const weekdayEl = document.getElementById("weekday");
const fullEl = document.getElementById("full"); // not in today-clock.html

function ordinal(n) {
  const s = ["th","st","nd","rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function render() {
  const now = new Date();
  bandEl.textContent = MONTHS[now.getMonth()] + " " + now.getFullYear();
  dayEl.textContent = now.getDate();
  weekdayEl.textContent = DAYS[now.getDay()];
  if (fullEl) fullEl.textContent = DAYS[now.getDay()] + ", " + ordinal(now.getDate()) + " " + MONTHS[now.getMonth()] + " " + now.getFullYear();
}

render();
// Refresh every 30s so the date rolls over at midnight
setInterval(render, 30 * 1000);
