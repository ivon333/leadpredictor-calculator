const revenueInput = document.querySelector("#revenue");
const orderValueInput = document.querySelector("#order-value");
const currencyInput = document.querySelector("#currency");
const leadRateInput = document.querySelector("#lead-rate");
const prospectRateInput = document.querySelector("#prospect-rate");
const statusMessage = document.querySelector("#calculation-status");
const currencySymbols = {
  USD: "$",
  EUR: "€",
  BGN: "лв.",
};

const outputs = {
  prospects: document.querySelector("#prospects-count"),
  leads: document.querySelector("#leads-count"),
  customers: document.querySelector("#customers-count"),
};

const chartOutputs = {
  prospects: document.querySelector("#chart-prospects"),
  leads: document.querySelector("#chart-leads"),
  customers: document.querySelector("#chart-customers"),
};

const progressBars = {
  prospects: document.querySelector("#prospects-progress"),
  leads: document.querySelector("#leads-progress"),
  customers: document.querySelector("#customers-progress"),
};

const chartBars = {
  prospects: document.querySelector("#bar-prospects"),
  leads: document.querySelector("#bar-leads"),
  customers: document.querySelector("#bar-customers"),
};

const percentOutputs = {
  prospects: document.querySelector("#prospects-percent"),
  leads: document.querySelector("#leads-percent"),
  customers: document.querySelector("#customers-percent"),
};

const numberFormatter = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 0,
});

function percentage(value) {
  return `${value.toFixed(2)}%`;
}

function setRateProgress(input) {
  const progress = ((Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100;
  input.style.setProperty("--range-progress", `${progress}%`);
}

function setUnavailable(message) {
  Object.values(outputs).forEach((output) => {
    output.textContent = "—";
  });
  Object.values(chartOutputs).forEach((output) => {
    output.textContent = "—";
  });
  Object.values(progressBars).forEach((bar) => {
    bar.style.width = "0%";
  });
  Object.values(chartBars).forEach((bar) => {
    bar.style.width = "0%";
  });
  Object.values(percentOutputs).forEach((output) => {
    output.textContent = "—";
  });
  document.querySelector("#axis-maximum").textContent = "—";
  statusMessage.textContent = message;
}

function updateCalculator() {
  setRateProgress(leadRateInput);
  setRateProgress(prospectRateInput);
  document.querySelector("#lead-rate-value").textContent = percentage(Number(leadRateInput.value));
  document.querySelector("#prospect-rate-value").textContent = percentage(Number(prospectRateInput.value));

  const revenue = Number(revenueInput.value);
  const averageOrderValue = Number(orderValueInput.value);
  const leadResponseRate = Number(leadRateInput.value);
  const prospectResponseRate = Number(prospectRateInput.value);

  if (revenueInput.value.trim() === "" || !Number.isFinite(revenue) || revenue < 0) {
    setUnavailable("Enter a valid total revenue to calculate the audience.");
    return;
  }
  if (orderValueInput.value.trim() === "" || !Number.isFinite(averageOrderValue) || averageOrderValue <= 0) {
    setUnavailable("Average order value must be greater than zero.");
    return;
  }

  const customers = Math.ceil(revenue / averageOrderValue);
  const leads = Math.ceil((customers * 100) / leadResponseRate);
  const prospects = Math.ceil((leads * 100) / prospectResponseRate);
  const values = { prospects, leads, customers };
  const maximum = Math.max(prospects, 1);

  Object.entries(values).forEach(([key, value]) => {
    outputs[key].textContent = numberFormatter.format(value);
    chartOutputs[key].textContent = numberFormatter.format(value);
    const share = (value / maximum) * 100;
    progressBars[key].style.width = `${share}%`;
    chartBars[key].style.width = `${share}%`;
    percentOutputs[key].textContent = `${Math.round(share)}%`;
  });

  document.querySelector("#axis-maximum").textContent = `${numberFormatter.format(maximum)} people`;
  statusMessage.textContent = "";
}

function updateCurrencySymbols() {
  const symbol = currencySymbols[currencyInput.value];
  document.querySelectorAll(".currency-symbol").forEach((element) => {
    element.textContent = symbol;
  });
  document.querySelector("#currency-preview").textContent = symbol;
}

[revenueInput, orderValueInput, leadRateInput, prospectRateInput].forEach((input) => {
  input.addEventListener("input", updateCalculator);
});

currencyInput.addEventListener("change", updateCurrencySymbols);

updateCurrencySymbols();
updateCalculator();
