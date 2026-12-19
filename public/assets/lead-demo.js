const rowInput = document.querySelector("#demo-row");
const donButton = document.querySelector("#fill-don");
const adminButton = document.querySelector("#fill-admin");
const resetButton = document.querySelector("#reset-demo");
const roleField = document.querySelector("#lead-role");
const nameField = document.querySelector("#lead-name");
const emailField = document.querySelector("#lead-email");
const facilityField = document.querySelector("#lead-facility");
const demoStatus = document.querySelector("#demo-status");

function clearForm() {
  roleField.value = "";
  nameField.value = "";
  emailField.value = "";
  facilityField.value = "";
}

function showStatus(message, isError = false) {
  demoStatus.textContent = message;
  rowInput.setAttribute("aria-invalid", String(isError));
}

function fillForm(contactLabel, role) {
  clearForm();
  // The public demo expects one label per line and only displays values locally.
  const labels = new Map();
  for (const line of rowInput.value.split(/\r?\n/)) {
    const field = line.match(/^\s*(DON|ADMIN|Facility):\s*(.*)$/i);
    if (field) {
      labels.set(field[1].toLowerCase(), field[2].trim());
    }
  }

  const facility = labels.get("facility");
  const contact = labels.get(contactLabel) ?? "";
  const emailPattern = /[^\s@]+@[^\s@]+/;
  const email = contact.match(emailPattern)?.[0] ?? "";
  const name = contact.replace(emailPattern, "").trim();

  if (!facility || !name) {
    showStatus("Include a facility and the name of the selected contact.", true);
    return;
  }

  // Use the browser's email input validation before filling any demo fields.
  const emailCheck = document.createElement("input");
  emailCheck.type = "email";
  emailCheck.required = true;
  emailCheck.value = email;
  if (!emailCheck.validity.valid) {
    showStatus("Include a valid fictional email address for the selected contact.", true);
    return;
  }

  roleField.value = role;
  nameField.value = name;
  emailField.value = email;
  facilityField.value = facility;
  showStatus(`Filled the form for ${name}. You can review the details.`);
}

donButton.addEventListener("click", () => fillForm("don", "Director of Nursing"));
adminButton.addEventListener("click", () => fillForm("admin", "Administrator"));

resetButton.addEventListener("click", () => {
  rowInput.value = rowInput.defaultValue;
  clearForm();
  showStatus("Demo reset. The sample row is ready to use again.");
});

rowInput.addEventListener("input", () => {
  clearForm();
  showStatus("");
});

rowInput.disabled = false;
donButton.disabled = false;
adminButton.disabled = false;
resetButton.disabled = false;
