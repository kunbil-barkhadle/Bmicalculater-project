document.getElementById("calcBtn").addEventListener("click", function () {
  const wt = parseFloat(document.getElementById("weight").value);
  const ht = parseFloat(document.getElementById("height").value);
  const errorEl = document.getElementById("error");
  const resultEl = document.getElementById("result");

  if (!wt || !ht) {
    errorEl.textContent = "Enter weight & height";
    resultEl.textContent = "";
    return;
  }

  if (wt <= 0 || ht <= 0) {
    errorEl.textContent = "Cannot be zero or negative";
    resultEl.textContent = "";
    return;
  }

  errorEl.textContent = "";

  const bmi = wt / ((ht / 100) ** 2);
  let status = "";
  if (bmi < 18.5) status = "Underweight";
  else if (bmi < 25) status = "Normal";
  else if (bmi < 30) status = "Overweight";
  else status = "Obese";

  resultEl.textContent = `Your BMI is ${bmi.toFixed(1)} (${status})`;
});