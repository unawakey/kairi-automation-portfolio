const inputs = document.querySelector("#impact-inputs");
const manualInput = document.querySelector("#impact-manual");
const automatedInput = document.querySelector("#impact-automated");
const volumeInput = document.querySelector("#impact-volume");
const feedback = document.querySelector("#impact-feedback");
const dailyLabel = document.querySelector("#impact-daily-label");
const percentLabel = document.querySelector("#impact-percent-label");
const dailyOutput = document.querySelector("#impact-daily");
const percentOutput = document.querySelector("#impact-percent");
const manualBar = document.querySelector("#impact-manual-bar");
const automatedBar = document.querySelector("#impact-automated-bar");
const manualTime = document.querySelector("#impact-manual-time");
const automatedTime = document.querySelector("#impact-automated-time");

const number = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const seconds = new Intl.NumberFormat("en", { maximumFractionDigits: 3 });

function updateImpact() {
  const manual = manualInput.valueAsNumber;
  const automated = automatedInput.valueAsNumber;
  const volume = volumeInput.valueAsNumber;
  const dailyMinutes = (manual - automated) * (volume / 60);
  const percentage = ((manual - automated) / manual) * 100;
  const valid = [manualInput, automatedInput, volumeInput].every(input => input.validity.valid)
    && manual > 0 && Number.isFinite(dailyMinutes) && Number.isFinite(percentage);

  manualInput.setAttribute("aria-invalid", String(!manualInput.validity.valid || manual === 0));
  automatedInput.setAttribute("aria-invalid", String(!automatedInput.validity.valid));
  volumeInput.setAttribute("aria-invalid", String(!volumeInput.validity.valid));

  if (!valid) {
    dailyOutput.textContent = "—";
    percentOutput.textContent = "—";
    manualBar.value = 0;
    automatedBar.value = 0;
    manualTime.textContent = "—";
    automatedTime.textContent = "—";
    feedback.textContent = "Enter a manual time above zero, an automated time of zero or more, and a whole number of leads. If the estimate is too large, try smaller values.";
    feedback.hidden = false;
    return;
  }

  feedback.hidden = true;
  const slowdown = automated > manual;
  dailyLabel.textContent = slowdown ? "Daily time added" : "Daily time saved";
  percentLabel.textContent = slowdown ? "Time increase per lead" : "Time reduction per lead";
  dailyOutput.textContent = `${number.format(Math.abs(dailyMinutes))} min`;
  percentOutput.textContent = `${number.format(Math.abs(percentage))}%`;

  const longest = Math.max(manual, automated);
  manualBar.max = longest;
  automatedBar.max = longest;
  manualBar.value = manual;
  automatedBar.value = automated;
  manualTime.textContent = `${seconds.format(manual)} s`;
  automatedTime.textContent = `${seconds.format(automated)} s`;
}

inputs.disabled = false;
inputs.addEventListener("input", updateImpact);
updateImpact();
