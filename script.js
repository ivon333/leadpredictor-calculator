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
const campaignChart = document.querySelector("#campaign-chart");
const chartScroll = document.querySelector(".chart-scroll");
const chartTooltip = document.querySelector("#chart-tooltip");
const chartDuration = document.querySelector("#chart-duration");
const chartStatus = document.querySelector("#chart-status");
const svgNamespace = "http://www.w3.org/2000/svg";
const currencySymbols = {
  USD: "$",
  EUR: "€",
  BGN: "лв.",
};
const languageSettings = {
  en: { locale: "en-US", code: "EN" },
  fr: { locale: "fr-FR", code: "FR" },
  bg: { locale: "bg-BG", code: "BG" },
  es: { locale: "es-ES", code: "ES" },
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
    chartDescription: "Cumulative audience targets by campaign period.",
    chartTitle: "Campaign target chart",
    chartLegend: "Campaign target series",
    axisPeopleTitle: "People",
    dayAxis: "Days",
    weekAxis: "Weeks",
    monthAxis: "Months",
    dayTooltip: "Day #{period}",
    weekTooltip: "Week #{period}",
    monthTooltip: "Month #{period}",
    dayUnit: "days",
    weekUnit: "weeks",
    monthUnit: "months",
    selectCampaignDates: "Select both campaign dates to calculate the timeline.",
    invalidCampaignDates: "Campaign end must be on or after campaign start.",
    unavailableMilestones: "Enter valid revenue and average order value to display the chart.",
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
    chartDescription: "Objectifs cumulés de contacts, prospects qualifiés et clients par période.",
    chartTitle: "Graphique des objectifs de campagne",
    chartLegend: "Séries des objectifs de campagne",
    axisPeopleTitle: "Personnes",
    dayAxis: "Jours",
    weekAxis: "Semaines",
    monthAxis: "Mois",
    dayTooltip: "Jour nº {period}",
    weekTooltip: "Semaine nº {period}",
    monthTooltip: "Mois nº {period}",
    dayUnit: "jours",
    weekUnit: "semaines",
    monthUnit: "mois",
    selectCampaignDates: "Sélectionnez les deux dates de campagne pour calculer le calendrier.",
    invalidCampaignDates: "La fin de campagne doit être postérieure ou égale à son début.",
    unavailableMilestones: "Saisissez un chiffre d’affaires et une valeur moyenne de commande valides pour afficher le graphique.",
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
    chartDescription: "Натрупващи се цели за контакти, потенциални клиенти и клиенти по период.",
    chartTitle: "Графика на целите на кампанията",
    chartLegend: "Показатели на кампанията",
    axisPeopleTitle: "Хора",
    dayAxis: "Дни",
    weekAxis: "Седмици",
    monthAxis: "Месеци",
    dayTooltip: "Ден №{period}",
    weekTooltip: "Седмица №{period}",
    monthTooltip: "Месец №{period}",
    dayUnit: "дни",
    weekUnit: "седмици",
    monthUnit: "месеца",
    selectCampaignDates: "Изберете начална и крайна дата, за да изчислите графика.",
    invalidCampaignDates: "Краят на кампанията трябва да е на или след началната дата.",
    unavailableMilestones: "Въведете валиден оборот и средна стойност на поръчката, за да се покаже графиката.",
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
  es: {
    pageTitle: "Predicción de clientes potenciales",
    brand: "<strong>Predicción</strong> de clientes potenciales",
    brandHome: "Inicio de Predicción de clientes potenciales",
    liveEstimate: "Estimación de campaña en tiempo real",
    dashboardLabel: "Calculadora de clientes potenciales",
    campaignPlanner: "PLANIFICADOR DE CAMPAÑAS",
    campaignInputs: "Datos de la campaña",
    language: "Idioma",
    currency: "Moneda",
    campaignStart: "Inicio de campaña",
    campaignEnd: "Fin de campaña",
    chartDescription: "Objetivos acumulados de contactos, clientes potenciales y clientes por período.",
    chartTitle: "Gráfico de objetivos de campaña",
    chartLegend: "Series de objetivos de campaña",
    axisPeopleTitle: "Personas",
    dayAxis: "Días",
    weekAxis: "Semanas",
    monthAxis: "Meses",
    dayTooltip: "Día n.º {period}",
    weekTooltip: "Semana n.º {period}",
    monthTooltip: "Mes n.º {period}",
    dayUnit: "días",
    weekUnit: "semanas",
    monthUnit: "meses",
    selectCampaignDates: "Selecciona las fechas de inicio y fin para calcular la duración.",
    invalidCampaignDates: "La fecha de fin debe ser igual o posterior a la fecha de inicio.",
    unavailableMilestones: "Introduce ingresos y un valor medio del pedido válidos para mostrar el gráfico.",
    revenue: "Ingresos totales",
    averageOrderValue: "Valor medio del pedido",
    formulaTitle: "Cómo se calcula",
    formulaCustomers: "<strong>Clientes</strong> = ingresos ÷ valor medio del pedido",
    formulaLeads: "<strong>Clientes potenciales</strong> = clientes × 100 ÷ tasa de respuesta de clientes potenciales",
    formulaProspects: "<strong>Contactos</strong> = clientes potenciales × 100 ÷ tasa de respuesta de contactos",
    projectedAudience: "AUDIENCIA PROYECTADA",
    campaignFunnel: "Embudo de campaña",
    funnelDescription: "Volumen estimado en cada etapa de la campaña.",
    prospects: "Contactos",
    leads: "Clientes potenciales",
    customers: "Clientes",
    requiredAudience: "Audiencia necesaria para la campaña",
    requiredProspects: "Contactos necesarios",
    requiredLeads: "Clientes potenciales necesarios",
    requiredCustomers: "Clientes necesarios",
    conversionAssumptions: "SUPUESTOS DE CONVERSIÓN",
    responseRates: "Tasas de respuesta",
    adjustRates: "Ajusta las tasas para actualizar la estimación",
    leadResponseRate: "Tasa de respuesta de clientes potenciales",
    prospectResponseRate: "Tasa de respuesta de contactos",
    footerBrand: "PREDICCIÓN DE CLIENTES POTENCIALES",
    footerTagline: "Planifica tu campaña con confianza",
    people: "personas",
    invalidRevenue: "Introduce unos ingresos totales válidos para calcular la audiencia.",
    invalidOrderValue: "El valor medio del pedido debe ser mayor que cero.",
    usdOption: "USD — Dólar estadounidense ($)",
    eurOption: "EUR — Euro (€)",
    bgnOption: "BGN — Lev búlgaro (лв.)",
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

const progressBars = {
  prospects: document.querySelector("#prospects-progress"),
  leads: document.querySelector("#leads-progress"),
  customers: document.querySelector("#customers-progress"),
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
  Object.values(progressBars).forEach((bar) => {
    bar.style.width = "0%";
  });
  Object.values(percentOutputs).forEach((output) => {
    output.textContent = "—";
  });
  statusMessage.textContent = message;
  currentTargets = null;
  updateCampaignChart(null);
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
    const share = (value / maximum) * 100;
    progressBars[key].style.width = `${share}%`;
    percentOutputs[key].textContent = `${Math.round(share)}%`;
  });

  statusMessage.textContent = "";
  currentTargets = values;
  updateCampaignChart(values);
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

function createSvgElement(tagName, attributes = {}, text = "") {
  const element = document.createElementNS(svgNamespace, tagName);
  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
  if (text) element.textContent = text;
  return element;
}

function hideChartTooltip() {
  chartTooltip.hidden = true;
}

function showChartTooltip(bar, event) {
  if (!bar) return;
  const translation = translations[currentLanguage];
  const period = Number(bar.dataset.period);
  const template = translation[`${bar.dataset.unit}Tooltip`];
  const title = document.createElement("strong");
  title.textContent = template.replace("{period}", numberFormatter.format(period));
  chartTooltip.replaceChildren(title);

  ["prospects", "leads", "customers"].forEach((key) => {
    const line = document.createElement("div");
    line.textContent = `${translation[key]}: ${numberFormatter.format(Number(bar.dataset[key]))}`;
    chartTooltip.append(line);
  });

  const bounds = bar.getBoundingClientRect();
  const hasPointer = event && event.type === "pointermove";
  const pointerX = hasPointer ? event.clientX : bounds.left + bounds.width / 2;
  chartTooltip.hidden = false;
  const tooltipBounds = chartTooltip.getBoundingClientRect();
  chartTooltip.style.left = `${Math.max(8, Math.min(pointerX + 12, window.innerWidth - tooltipBounds.width - 8))}px`;
  const top = bounds.top - tooltipBounds.height - 8;
  chartTooltip.style.top = `${top >= 8 ? top : Math.min(bounds.bottom + 8, window.innerHeight - tooltipBounds.height - 8)}px`;
}

function updateCampaignChart(targets = currentTargets) {
  const translation = translations[currentLanguage];
  const startValue = campaignStartInput.value;
  const endValue = campaignEndInput.value;
  chartTooltip.hidden = true;
  campaignChart.replaceChildren();
  campaignChart.setAttribute("aria-label", translation.chartTitle);

  if (!startValue || !endValue) {
    chartDuration.textContent = "—";
    chartStatus.textContent = translation.selectCampaignDates;
    return;
  }

  const elapsedDays = dateToUtcDay(endValue) - dateToUtcDay(startValue);
  if (elapsedDays < 0) {
    chartDuration.textContent = "—";
    chartStatus.textContent = translation.invalidCampaignDates;
    return;
  }

  const durationDays = Math.max(1, elapsedDays);
  const durationFormatter = new Intl.NumberFormat(languageSettings[currentLanguage].locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  chartDuration.textContent = [
    `${durationFormatter.format(durationDays)} ${translation.dayUnit}`,
    `${durationFormatter.format(durationDays / 7)} ${translation.weekUnit}`,
    `${durationFormatter.format(durationDays / 30.44)} ${translation.monthUnit}`,
  ].join(" · ");

  let unit;
  let periodDays;
  let axisTitle;
  let tooltipUnit;
  if (durationDays < 14) {
    unit = "day";
    periodDays = 1;
    axisTitle = translation.dayAxis;
    tooltipUnit = "day";
  } else if (durationDays <= 56) {
    unit = "week";
    periodDays = 7;
    axisTitle = translation.weekAxis;
    tooltipUnit = "week";
  } else {
    unit = "month";
    periodDays = 30.44;
    axisTitle = translation.monthAxis;
    tooltipUnit = "month";
  }

  const top = 18;
  const left = 58;
  const right = 48;
  const viewportWidth = chartScroll.clientWidth || 480;
  const periodCount = Math.max(1, Math.ceil(Math.round((durationDays / periodDays) * 10) / 10));

  if (!targets) {
    campaignChart.setAttribute("width", viewportWidth);
    campaignChart.setAttribute("height", 300);
    campaignChart.setAttribute("viewBox", `0 0 ${viewportWidth} 300`);
    chartStatus.textContent = translation.unavailableMilestones;
    return;
  }

  chartStatus.textContent = "";
  const maxTotal = Math.max(1, targets.prospects);
  const plotWidth = viewportWidth - left - right;
  const desiredTickCount = Math.max(2, Math.floor(plotWidth / 58));
  let tickStep;
  if (maxTotal <= 20) {
    tickStep = Math.max(1, Math.ceil(maxTotal / desiredTickCount));
  } else {
    const roughStep = maxTotal / desiredTickCount;
    const magnitude = 10 ** Math.floor(Math.log10(roughStep));
    tickStep = Math.max(20, [1, 2, 5, 10].find((multiple) => multiple * magnitude >= roughStep) * magnitude);
  }
  const axisMaximum = Math.max(tickStep, Math.ceil(maxTotal / tickStep) * tickStep);
  const chartWidth = viewportWidth;
  const chartHeight = Math.max(300, top + 42 + periodCount * 36);
  const bottom = chartHeight - 42;
  const plotHeight = bottom - top;
  const slotHeight = plotHeight / periodCount;
  const barHeight = Math.min(26, slotHeight * 0.62);

  campaignChart.setAttribute("width", chartWidth);
  campaignChart.setAttribute("height", chartHeight);
  campaignChart.setAttribute("viewBox", `0 0 ${chartWidth} ${chartHeight}`);
  campaignChart.append(
    createSvgElement("title", {}, translation.chartTitle),
    createSvgElement("desc", {}, translation.chartDescription),
  );

  for (let value = 0; value <= axisMaximum; value += tickStep) {
    const x = left + (value / axisMaximum) * plotWidth;
    campaignChart.append(
      createSvgElement("line", {
        x1: x,
        x2: x,
        y1: top,
        y2: bottom,
        class: value === 0 ? "chart-axis" : "chart-gridline",
      }),
      createSvgElement("text", {
        x,
        y: bottom + 15,
        "text-anchor": "middle",
        class: "chart-tick-label",
      }, `${numberFormatter.format(value)} ${translation.people}`),
    );
  }

  campaignChart.append(
    createSvgElement("line", {
      x1: left,
      x2: chartWidth - right,
      y1: bottom,
      y2: bottom,
      class: "chart-axis",
    }),
  );

  const milestones = Array.from({ length: periodCount }, (_, index) => {
    const period = index + 1;
    const progress = period / periodCount;
    const finalPeriod = period === periodCount;
    const cumulativeTarget = (target) => {
      const count = Math.ceil(target * progress);
      return finalPeriod ? target : Math.min(count, Math.max(0, target - 1));
    };
    return {
      period,
      prospects: cumulativeTarget(targets.prospects),
      leads: cumulativeTarget(targets.leads),
      customers: cumulativeTarget(targets.customers),
    };
  });

  milestones.forEach((milestone, index) => {
    const centerY = top + slotHeight * (index + 0.5);
    const group = createSvgElement("g", {
      class: "chart-bar",
      tabindex: "0",
      role: "img",
      "data-period": milestone.period,
      "data-unit": tooltipUnit,
      "data-prospects": milestone.prospects,
      "data-leads": milestone.leads,
      "data-customers": milestone.customers,
    });
    const tooltipTitle = translation[`${tooltipUnit}Tooltip`].replace(
      "{period}",
      numberFormatter.format(milestone.period),
    );
    group.setAttribute("aria-label", `${tooltipTitle}. ${translation.prospects}: ${numberFormatter.format(milestone.prospects)}. ${translation.leads}: ${numberFormatter.format(milestone.leads)}. ${translation.customers}: ${numberFormatter.format(milestone.customers)}.`);

    let stackedValue = 0;
    const segments = [
      { key: "customers", value: milestone.customers },
      { key: "leads", value: Math.max(0, milestone.leads - milestone.customers) },
      { key: "prospects", value: Math.max(0, milestone.prospects - milestone.leads) },
    ];
    segments.forEach(({ key, value: segmentValue }) => {
      const segmentWidth = (segmentValue / axisMaximum) * plotWidth;
      const x = left + (stackedValue / axisMaximum) * plotWidth;
      group.append(createSvgElement("rect", {
        x,
        y: centerY - barHeight / 2,
        width: segmentWidth,
        height: barHeight,
        rx: 1.5,
        class: `chart-${key}`,
      }));
      stackedValue += segmentValue;
    });

    campaignChart.append(
      group,
      createSvgElement("text", {
        x: left - 9,
        y: centerY + 3,
        "text-anchor": "end",
        class: "chart-period-label",
      }, numberFormatter.format(milestone.period)),
    );
  });

  campaignChart.append(
    createSvgElement("text", {
      x: 13,
      y: top + plotHeight / 2,
      transform: `rotate(-90 13 ${top + plotHeight / 2})`,
      "text-anchor": "middle",
      class: "chart-axis-title",
    }, axisTitle),
    createSvgElement("text", {
      x: left + plotWidth / 2,
      y: chartHeight - 5,
      "text-anchor": "middle",
      class: "chart-axis-title",
    }, translation.axisPeopleTitle),
  );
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
campaignStartInput.addEventListener("input", () => updateCampaignChart());
campaignEndInput.addEventListener("input", () => updateCampaignChart());
window.addEventListener("resize", () => updateCampaignChart());
campaignChart.addEventListener("pointermove", (event) => {
  const bar = event.target.closest(".chart-bar");
  if (bar) showChartTooltip(bar, event);
  else hideChartTooltip();
});
campaignChart.addEventListener("pointerleave", hideChartTooltip);
campaignChart.addEventListener("focusin", (event) => {
  const bar = event.target.closest(".chart-bar");
  if (bar) showChartTooltip(bar, event);
});
campaignChart.addEventListener("focusout", hideChartTooltip);

const today = new Date();
const campaignEnd = new Date(today);
campaignEnd.setDate(campaignEnd.getDate() + 30);
document.querySelector("#campaign-start").value = formatLocalDate(today);
document.querySelector("#campaign-end").value = formatLocalDate(campaignEnd);

updateCurrencySymbols();
updateCalculator();
