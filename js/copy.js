// Copies a text field and confirms on the button.
// Embeds may block clipboard access, so the last resort is to leave the text selected.
async function copyField(field, button) {
  let copied = true;
  try { await navigator.clipboard.writeText(field.value); }
  catch (e) {
    field.focus();
    field.select();
    copied = document.execCommand("copy");
  }
  button.dataset.text ??= button.textContent;
  button.textContent = copied ? "Copied" : "Press Ctrl/⌘ C";
  clearTimeout(button.timer);
  button.timer = setTimeout(() => (button.textContent = button.dataset.text), copied ? 1400 : 4000);
}
