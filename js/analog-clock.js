// Used by analog-clock.html and today-clock.html
// Build 60 marks: every 5th is a bold hour bar, the rest thin minute ticks
(function buildTicks() {
  const ticks = document.getElementById("ticks");
  for (let i = 0; i < 60; i++) {
    const t = document.createElement("div");
    t.className = "tick" + (i % 5 === 0 ? " hour" : "");
    t.style.transform = `translateX(-50%) rotate(${i * 6}deg)`;
    ticks.appendChild(t);
  }
})();

const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");

function tick() {
  const now = new Date();
  const s = now.getSeconds() + now.getMilliseconds() / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;

  secondEl.style.transform = `translate(-50%, -100%) rotate(${s * 6}deg)`;
  minuteEl.style.transform = `translate(-50%, -100%) rotate(${m * 6}deg)`;
  hourEl.style.transform   = `translate(-50%, -100%) rotate(${h * 30}deg)`;

  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
