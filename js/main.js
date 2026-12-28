const header = document.querySelector("header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

function updateHeaderHeight() {
  document.body.style.setProperty("--header-height", header.offsetHeight + "px");
}

window.addEventListener("DOMContentLoaded", updateHeaderHeight);
window.addEventListener("load", updateHeaderHeight);
window.addEventListener("resize", updateHeaderHeight);

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  navToggle.textContent = open ? "Κλείσιμο" : "☰ Μενού";
});

document.querySelectorAll("#site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "☰ Μενού";
  });
});

const form = document.getElementById("booking-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameField = document.getElementById("name");
  const phoneField = document.getElementById("phone");
  const timeField = document.getElementById("time");
  const projectField = document.getElementById("project");

  const name = nameField.value.trim();
  const phone = phoneField.value.trim();
  const time = timeField.value;
  const project = projectField.value;

  const fields = [nameField, phoneField, timeField, projectField];
  fields.forEach((field) => field.classList.remove("invalid"));

  let valid = true;

  if (name === "") {
    nameField.classList.add("invalid");
    valid = false;
  }
  if (phone.length < 10) {
    phoneField.classList.add("invalid");
    valid = false;
  }
  if (time === "") {
    timeField.classList.add("invalid");
    valid = false;
  }
  if (project === "") {
    projectField.classList.add("invalid");
    valid = false;
  }

  if (!valid) {
    status.textContent = "Παρακαλούμε συμπληρώστε σωστά τα πεδία με κόκκινο πλαίσιο (το τηλέφωνο πρέπει να έχει 10 ψηφία).";
    status.style.color = "#c0392b";
    return;
  }

  const siteVisit = document.getElementById("site-visit").checked
    ? ", με επίσκεψη στον χώρο"
    : "";

  const message = `Ευχαριστούμε, ${name}. Λάβαμε το αίτημά σας για ${project} (${time}${siteVisit}) και θα επικοινωνήσουμε στο ${phone}.`;

  status.textContent = message;
  status.style.color = "#1e7b3a";
});
