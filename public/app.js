const button = document.getElementById("fortune-button");
const card = document.getElementById("fortune-card");
const textEl = document.getElementById("fortune-text");
const badgeEl = document.getElementById("fortune-badge");
const errorEl = document.getElementById("error-banner");

async function loadFortune() {
  errorEl.hidden = true;
  button.disabled = true;
  button.textContent = "Consulting the oracle…";

  try {
    const res = await fetch("/api/fortune", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`request failed with status ${res.status}`);
    }
    const data = await res.json();

    textEl.textContent = data.text;
    if (data.category) {
      badgeEl.textContent = data.category;
      badgeEl.style.setProperty("--badge-color", data.color || "#7c3aed");
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
    }
    card.hidden = false;
  } catch (err) {
    errorEl.textContent = `Something went wrong — ${err.message}`;
    errorEl.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = "Give me a fortune";
  }
}

button.addEventListener("click", loadFortune);
