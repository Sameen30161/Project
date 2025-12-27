const form = document.getElementById("regForm");
const toast = document.getElementById("toast");

// Show error under a field
function showError(id, message) {
  const el = document.getElementById("err-" + id);
  if (el) el.textContent = message;
}

// Validate form
function validateForm() {

  let valid = true;

  // Name
  const name = document.getElementById("name").value.trim();
  if (name.length < 2) {
    showError("name", "Enter at least 2 characters");
    valid = false;
  } else showError("name", "");

  // Email
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Enter a valid email");
    valid = false;
  } else showError("email", "");

  // Type (dropdown)
  const type = document.getElementById("type").value;
  if (type === "") {
    showError("type", "Select an event type");
    valid = false;
  } else showError("type", "");

  // Mode (radio)
  let modeSelected = [...document.querySelectorAll('input[name="mode"]')]
                      .some(m => m.checked);

  if (!modeSelected) {
    showError("mode", "Choose a mode");
    valid = false;
  } else showError("mode", "");

  // Date
  const date = document.getElementById("date").value;
  if (!date) {
    showError("date", "Pick a date");
    valid = false;
  } else showError("date", "");

  // Terms & Conditions
  const terms = document.getElementById("terms").checked;
  if (!terms) {
    showError("terms", "You must accept terms");
    valid = false;
  } else showError("terms", "");

  return valid;
}

// On Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (validateForm()) {

    toast.style.display = "block";
    setTimeout(() => toast.style.display = "none", 3000);

    form.reset();

    // Clear error text after reset
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

  } else {
    toast.style.display = "none";
  }
});

// On Reset
form.addEventListener("reset", function () {
  setTimeout(() => {
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    toast.style.display = "none";
  }, 0);
});