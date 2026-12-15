const revenueInput = document.querySelector("#revenue");
const orderValueInput = document.querySelector("#order-value");
const currencyInput = document.querySelector("#currency");
const languageInput = document.querySelector("#language");
const leadRateInput = document.querySelector("#lead-rate");
const prospectRateInput = document.querySelector("#prospect-rate");
const statusMessage = document.querySelector("#calculation-status");
const currencyPreview = document.querySelector("#currency-preview");
const languagePreview = document.querySelector("#language-preview");
const campaignStartInput = document.querySelector("#campaign-start");
const campaignEndInput = document.querySelector("#campaign-end");
const milestoneRows = document.querySelector("#milestone-rows");
const campaignDurationOutput = document.querySelector("#campaign-duration");
const timelineUnitOutput = document.querySelector("#timeline-unit");
const currencySymbols = {
  USD: "$",
  EUR: "€",
  BGN: "лв.",
};
const languageSettings = {
  en: { locale: "en-US", code: "EN" },
  fr: { locale: "fr-FR", code: "FR" },
  bg: { locale: "bg-BG", code: "BG" },
};
const translations = {
  en: {
    pageTitle: "Lead Predictor",
    brand: "<strong>Lead</strong> Predictor",
    brandHome: "Lead Predictor home",
    liveEstimate: "Live campaign estimate",
    dashboardLabel: "Campaign lead calculator",
    campaignPlanner: "CAMPAIGN PLANNER",
    campaignInputs: "Campaign inputs",
    language: "Language",
    currency: "Currency",
    campaignStart: "Campaign start",
    campaignEnd: "Campaign end",
    milestonePlanner: "MILESTONE PLANNER",
    timelineTitle: "Campaign timeline",
    cumulativeTargets: "Cumulative target by period",
    totalDuration: "Total duration",
    timelineUnit: "Timeline unit",
    periodColumn: "Period",
    dayUnit: "days",
    weekUnit: "weeks",
    monthUnit: "months",
    dayPeriod: "Day {period}",
    weekPeriod: "Week {period}",
    monthPeriod: "Month {period}",
    milestoneTable: "Cumulative campaign milestones",
    selectCampaignDates: "Select both campaign dates to calculate the timeline.",
    invalidCampaignDates: "Campaign end must be on or after campaign start.",
    unavailableMilestones: "Enter valid revenue and average order value to generate milestones.",
    revenue: "Total revenue",
    averageOrderValue: "Average order value",
    formulaTitle: "How it is calculated",
    formulaCustomers: "<strong>Customers</strong> = revenue ÷ average order value",
    formulaLeads: "<strong>Leads</strong> = customers × 100 ÷ lead response rate",
    formulaProspects: "<strong>Prospects</strong> = leads × 100 ÷ prospect response rate",
    projectedAudience: "PROJECTED AUDIENCE",
    campaignFunnel: "Campaign funnel",
    funnelDescription: "Estimated volume at each stage of your campaign.",
    prospects: "Prospects",
    leads: "Leads",
    customers: "Customers",
    requiredAudience: "Required campaign audience",
    requiredProspects: "Required prospects",
    requiredLeads: "Required leads",
    requiredCustomers: "Required customers",
    conversionAssumptions: "CONVERSION ASSUMPTIONS",
    responseRates: "Response rates",
    adjustRates: "Adjust to update your estimate",
    leadResponseRate: "Lead response rate",
    prospectResponseRate: "Prospect response rate",
    footerBrand: "LEAD PREDICTOR",
    footerTagline: "Plan your campaign with confidence",
    people: "people",
    invalidRevenue: "Enter a valid total revenue to calculate the audience.",
    invalidOrderValue: "Average order value must be greater than zero.",
    usdOption: "USD — US Dollar ($)",
    eurOption: "EUR — Euro (€)",
    bgnOption: "BGN — Bulgarian lev (лв.)",
  },
  fr: {
    pageTitle: "Prédicteur de prospects",
    brand: "<strong>Prédicteur</strong> de prospects",
    brandHome: "Accueil du prédicteur de prospects",
    liveEstimate: "Estimation de campagne en direct",
    dashboardLabel: "Calculateur de prospects de campagne",
    campaignPlanner: "PLANIFICATEUR DE CAMPAGNE",
    campaignInputs: "Paramètres de campagne",
    language: "Langue",
    currency: "Devise",
    campaignStart: "Début de campagne",
    campaignEnd: "Fin de campagne",
    milestonePlanner: "PLANIFICATION DES JALONS",
    timelineTitle: "Calendrier de campagne",
    cumulativeTargets: "Objectif cumulé par période",
    totalDuration: "Durée totale",
    timelineUnit: "Unité de temps",
    periodColumn: "Période",
    dayUnit: "jours",
    weekUnit: "semaines",
    monthUnit: "mois",
    dayPeriod: "Jour {period}",
    weekPeriod: "Semaine {period}",
    monthPeriod: "Mois {period}",
    milestoneTable: "Jalons cumulés de la campagne",
    selectCampaignDates: "Sélectionnez les deux dates de campagne pour calculer le calendrier.",
    invalidCampaignDates: "La fin de campagne doit être postérieure ou égale à son début.",
    unavailableMilestones: "Saisissez un chiffre d’affaires et une valeur moyenne de commande valides pour générer les jalons.",
    revenue: "Chiffre d’affaires total",
    averageOrderValue: "Valeur moyenne d’une commande",
    formulaTitle: "Méthode de calcul",
    formulaCustomers: "<strong>Clients</strong> = chiffre d’affaires ÷ valeur moyenne d’une commande",
    formulaLeads: "<strong>Prospects qualifiés</strong> = clients × 100 ÷ taux de réponse des prospects qualifiés",
    formulaProspects: "<strong>Contacts</strong> = prospects qualifiés × 100 ÷ taux de réponse des contacts",
    projectedAudience: "AUDIENCE ESTIMÉE",
    campaignFunnel: "Entonnoir de campagne",
    funnelDescription: "Volume estimé à chaque étape de votre campagne.",
    prospects: "Contacts",
    leads: "Prospects qualifiés",
    customers: "Clients",
    requiredAudience: "Audience requise pour la campagne",
    requiredProspects: "Nombre de contacts requis",
    requiredLeads: "Nombre de prospects qualifiés requis",
    requiredCustomers: "Nombre de clients requis",
    conversionAssumptions: "HYPOTHÈSES DE CONVERSION",
    responseRates: "Taux de réponse",
    adjustRates: "Ajustez les taux pour actualiser l’estimation",
    leadResponseRate: "Taux de réponse des prospects qualifiés",
    prospectResponseRate: "Taux de réponse des contacts",
    footerBrand: "PRÉDICTEUR DE PROSPECTS",
    footerTagline: "Planifiez votre campagne en toute confiance",
    people: "personnes",
    invalidRevenue: "Saisissez un chiffre d’affaires total valide pour calculer l’audience.",
    invalidOrderValue: "La valeur moyenne d’une commande doit être supérieure à zéro.",
    usdOption: "USD — Dollar américain ($)",
    eurOption: "EUR — Euro (€)",
    bgnOption: "BGN — Lev bulgare (лв.)",
  },
  bg: {
    pageTitle: "Прогнозиране на потенциални клиенти",
    brand: "<strong>Прогноза</strong> за потенциални клиенти",
    brandHome: "Начало на прогнозата за потенциални клиенти",
    liveEstimate: "Текуща прогноза за кампанията",
    dashboardLabel: "Калкулатор за потенциални клиенти",
    campaignPlanner: "ПЛАНИРАНЕ НА КАМПАНИЯ",
    campaignInputs: "Входни данни за кампанията",
    language: "Език",
    currency: "Валута",
    campaignStart: "Начало на кампанията",
    campaignEnd: "Край на кампанията",
    milestonePlanner: "ПЛАНИРАНЕ НА ЕТАПИ",
    timelineTitle: "График на кампанията",
    cumulativeTargets: "Натрупваща се цел за периода",
    totalDuration: "Обща продължителност",
    timelineUnit: "Мерна единица",
    periodColumn: "Период",
    dayUnit: "дни",
    weekUnit: "седмици",
    monthUnit: "месеца",
    dayPeriod: "Ден {period}",
    weekPeriod: "Седмица {period}",
    monthPeriod: "Месец {period}",
    milestoneTable: "Натрупващи се етапи на кампанията",
    selectCampaignDates: "Изберете начална и крайна дата, за да изчислите графика.",
    invalidCampaignDates: "Краят на кампанията трябва да е на или след началната дата.",
    unavailableMilestones: "Въведете валиден оборот и средна стойност на поръчката, за да генерирате етапите.",
    revenue: "Общ оборот",
    averageOrderValue: "Средна стойност на поръчката",
    formulaTitle: "Начин на изчисление",
    formulaCustomers: "<strong>Клиенти</strong> = оборот ÷ средна стойност на поръчката",
    formulaLeads: "<strong>Потенциални клиенти</strong> = клиенти × 100 ÷ процент на отговор от потенциални клиенти",
    formulaProspects: "<strong>Контакти</strong> = потенциални клиенти × 100 ÷ процент на отговор от контакти",
    projectedAudience: "ПРОГНОЗИРАНА АУДИТОРИЯ",
    campaignFunnel: "Фуния на кампанията",
    funnelDescription: "Прогнозен брой на всеки етап от кампанията.",
    prospects: "Контакти",
    leads: "Потенциални клиенти",
    customers: "Клиенти",
    requiredAudience: "Необходима аудитория за кампанията",
    requiredProspects: "Необходими контакти",
    requiredLeads: "Необходими потенциални клиенти",
    requiredCustomers: "Необходими клиенти",
    conversionAssumptions: "ПРЕДПОЛОЖЕНИЯ ЗА КОНВЕРСИЯ",
    responseRates: "Проценти на отговор",
    adjustRates: "Променете процентите, за да обновите прогнозата",
    leadResponseRate: "Процент на отговор от потенциални клиенти",
    prospectResponseRate: "Процент на отговор от контакти",
    footerBrand: "ПРОГНОЗИРАНЕ НА ПОТЕНЦИАЛНИ КЛИЕНТИ",
    footerTagline: "Планирайте кампанията си уверено",
    people: "души",
    invalidRevenue: "Въведете валиден общ оборот, за да изчислите аудиторията.",
    invalidOrderValue: "Средната стойност на поръчката трябва да е по-голяма от нула.",
    usdOption: "USD — щатски долар ($)",
    eurOption: "EUR — евро (€)",
    bgnOption: "BGN — български лев (лв.)",
  },
};
let currentLanguage = languageInput.value;
let numberFormatter = new Intl.NumberFormat(languageSettings[currentLanguage].locale, {
  maximumFractionDigits: 0,
});
let currentTargets = null;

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

function percentage(value) {
  return `${new Intl.NumberFormat(languageSettings[currentLanguage].locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}%`;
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
  updateCampaignTimeline(null);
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
    setUnavailable(translations[currentLanguage].invalidRevenue);
    return;
  }
  if (orderValueInput.value.trim() === "" || !Number.isFinite(averageOrderValue) || averageOrderValue <= 0) {
    setUnavailable(translations[currentLanguage].invalidOrderValue);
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

  document.querySelector("#axis-maximum").textContent = `${numberFormatter.format(maximum)} ${translations[currentLanguage].people}`;
  statusMessage.textContent = "";
  currentTargets = values;
  updateCampaignTimeline(values);
}

function updateCurrencySymbols() {
  const symbol = currencySymbols[currencyInput.value];
  document.querySelectorAll(".currency-symbol").forEach((element) => {
    element.textContent = symbol;
  });
  currencyPreview.textContent = symbol;
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateToUtcDay(value) {
  const [year, month, day] = value.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / 86400000;
}

function updateCampaignTimeline(targets = currentTargets) {
  const translation = translations[currentLanguage];
  const startValue = campaignStartInput.value;
  const endValue = campaignEndInput.value;
  milestoneRows.replaceChildren();

  if (!startValue || !endValue) {
    campaignDurationOutput.textContent = "—";
    timelineUnitOutput.textContent = "—";
    document.querySelector("#timeline-status").textContent = translation.selectCampaignDates;
    return;
  }

  const elapsedDays = dateToUtcDay(endValue) - dateToUtcDay(startValue);
  if (elapsedDays < 0) {
    campaignDurationOutput.textContent = "—";
    timelineUnitOutput.textContent = "—";
    document.querySelector("#timeline-status").textContent = translation.invalidCampaignDates;
    return;
  }

  const durationDays = Math.max(1, elapsedDays);
  const durationFormatter = new Intl.NumberFormat(languageSettings[currentLanguage].locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  campaignDurationOutput.textContent = [
    `${durationFormatter.format(durationDays)} ${translation.dayUnit}`,
    `${durationFormatter.format(durationDays / 7)} ${translation.weekUnit}`,
    `${durationFormatter.format(durationDays / 30.44)} ${translation.monthUnit}`,
  ].join(" · ");

  let unit;
  let periodDays;
  let periodLabel;
  if (durationDays < 14) {
    unit = translation.dayUnit;
    periodDays = 1;
    periodLabel = translation.dayPeriod;
  } else if (durationDays <= 56) {
    unit = translation.weekUnit;
    periodDays = 7;
    periodLabel = translation.weekPeriod;
  } else {
    unit = translation.monthUnit;
    periodDays = 30.44;
    periodLabel = translation.monthPeriod;
  }
  timelineUnitOutput.textContent = unit;

  if (!targets) {
    document.querySelector("#timeline-status").textContent = translation.unavailableMilestones;
    return;
  }

  const periodCount = Math.ceil(durationDays / periodDays);
  const milestones = Array.from({ length: periodCount }, (_, index) => {
    const period = index + 1;
    const progress = Math.min((period * periodDays) / durationDays, 1);
    return {
      label: periodLabel.replace("{period}", numberFormatter.format(period)),
      prospects: Math.ceil(targets.prospects * progress),
      leads: Math.ceil(targets.leads * progress),
      customers: Math.ceil(targets.customers * progress),
    };
  });

  milestones.forEach((milestone) => {
    const row = document.createElement("tr");
    const periodCell = document.createElement("td");
    periodCell.textContent = milestone.label;
    row.append(periodCell);

    ["prospects", "leads", "customers"].forEach((key) => {
      const cell = document.createElement("td");
      cell.textContent = numberFormatter.format(milestone[key]);
      row.append(cell);
    });

    milestoneRows.append(row);
  });
  document.querySelector("#timeline-status").textContent = "";
}

function updateLanguage() {
  currentLanguage = languageInput.value;
  const translation = translations[currentLanguage];
  const locale = languageSettings[currentLanguage].locale;
  document.documentElement.lang = currentLanguage;
  document.title = translation.pageTitle;
  languagePreview.textContent = languageSettings[currentLanguage].code;
  numberFormatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.innerHTML = translation[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    element.setAttribute("aria-label", translation[key]);
  });

  currencyInput.options[0].textContent = translation.usdOption;
  currencyInput.options[1].textContent = translation.eurOption;
  currencyInput.options[2].textContent = translation.bgnOption;
  updateCalculator();
}

[revenueInput, orderValueInput, leadRateInput, prospectRateInput].forEach((input) => {
  input.addEventListener("input", updateCalculator);
});

currencyInput.addEventListener("change", updateCurrencySymbols);
languageInput.addEventListener("change", updateLanguage);
campaignStartInput.addEventListener("input", () => updateCampaignTimeline());
campaignEndInput.addEventListener("input", () => updateCampaignTimeline());

const today = new Date();
const campaignEnd = new Date(today);
campaignEnd.setDate(campaignEnd.getDate() + 30);
document.querySelector("#campaign-start").value = formatLocalDate(today);
document.querySelector("#campaign-end").value = formatLocalDate(campaignEnd);

updateCurrencySymbols();
updateCalculator();
