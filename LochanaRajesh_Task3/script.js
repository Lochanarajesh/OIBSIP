// Temperature Converter - vanilla JavaScript

// ----- Page elements -----
const form = document.getElementById("converter-form");
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const errorMessage = document.getElementById("error-message");

const resultElements = {
  celsius: document.getElementById("result-celsius"),
  fahrenheit: document.getElementById("result-fahrenheit"),
  kelvin: document.getElementById("result-kelvin")
};

const cardElements = {
  celsius: document.getElementById("card-celsius"),
  fahrenheit: document.getElementById("card-fahrenheit"),
  kelvin: document.getElementById("card-kelvin")
};

// ----- Unit details -----
const unitNames = {
  celsius: "Celsius",
  fahrenheit: "Fahrenheit",
  kelvin: "Kelvin"
};

const unitSymbols = {
  celsius: "°C",
  fahrenheit: "°F",
  kelvin: "K"
};

// Lowest physically possible value for each unit (absolute zero)
const absoluteZero = {
  celsius: -273.15,
  fahrenheit: -459.67,
  kelvin: 0
};

// ----- Conversion formulas -----
function celsiusToFahrenheit(c) { return (c * 9 / 5) + 32; }
function fahrenheitToCelsius(f) { return (f - 32) * 5 / 9; }
function celsiusToKelvin(c) { return c + 273.15; }
function kelvinToCelsius(k) { return k - 273.15; }
function fahrenheitToKelvin(f) { return (f - 32) * 5 / 9 + 273.15; }
function kelvinToFahrenheit(k) { return (k - 273.15) * 9 / 5 + 32; }

// Returns { celsius, fahrenheit, kelvin } for a value in the given unit
function convertAll(value, unit) {
  if (unit === "celsius") {
    return {
      celsius: value,
      fahrenheit: celsiusToFahrenheit(value),
      kelvin: celsiusToKelvin(value)
    };
  }
  if (unit === "fahrenheit") {
    return {
      celsius: fahrenheitToCelsius(value),
      fahrenheit: value,
      kelvin: fahrenheitToKelvin(value)
    };
  }
  return {
    celsius: kelvinToCelsius(value),
    fahrenheit: kelvinToFahrenheit(value),
    kelvin: value
  };
}

// ----- Helpers -----
// Accepts plain decimal numbers such as 25, -40, +3.5, .5 or 12.
function isNumeric(text) {
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(text);
}

// Rounds to 2 decimals and removes trailing zeros (also avoids "-0")
function formatNumber(number) {
  const rounded = Math.round(number * 100) / 100;
  return String(rounded === 0 ? 0 : rounded);
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  temperatureInput.classList.add("invalid");
  temperatureInput.setAttribute("aria-invalid", "true");
  clearResults();
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  temperatureInput.classList.remove("invalid");
  temperatureInput.removeAttribute("aria-invalid");
}

function clearResults() {
  for (const unit in resultElements) {
    resultElements[unit].textContent = "--";
    cardElements[unit].classList.remove("active");
  }
}

// ----- Main handler -----
function handleConvert(event) {
  event.preventDefault();

  const text = temperatureInput.value.trim();
  const unit = unitSelect.value;

  // 1. Empty input
  if (text === "") {
    showError("Please enter a temperature value.");
    return;
  }

  // 2. Non-numeric input
  if (!isNumeric(text)) {
    showError("Invalid input. Please enter a number only (for example 25 or -10.5).");
    return;
  }

  const value = Number(text);

  // 3. Absolute zero check
  if (value < absoluteZero[unit]) {
    showError(
      "Temperature cannot be below absolute zero. The minimum for " +
      unitNames[unit] + " is " + absoluteZero[unit] + " " + unitSymbols[unit] + "."
    );
    return;
  }

  // 4. Convert and display all three units
  hideError();
  const results = convertAll(value, unit);

  for (const name in results) {
    resultElements[name].textContent = formatNumber(results[name]) + " " + unitSymbols[name];
    cardElements[name].classList.toggle("active", name === unit);
  }
}

form.addEventListener("submit", handleConvert);
