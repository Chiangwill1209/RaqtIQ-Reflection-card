const form = document.querySelector("[data-form]");
const feed = document.querySelector("[data-feed]");
const emptyState = document.querySelector("[data-empty]");
const message = document.querySelector("[data-message]");

const summaryMatches = document.querySelector("[data-summary-matches]");
const summaryMinutes = document.querySelector("[data-summary-minutes]");
const summaryCalories = document.querySelector("[data-summary-calories]");
const summaryWins = document.querySelector("[data-summary-wins]");
const summaryNote = document.querySelector("[data-summary-note]");

const totals = {
  matches: 0,
  minutes: 0,
  calories: 0,
  wins: 0,
};

const formatNumber = (value) => {
  if (!Number.isFinite(value)) {
    return "0";
  }
  return value.toLocaleString("en-US");
};

const formatDecimal = (value) => {
  if (!Number.isFinite(value)) {
    return "0.0";
  }
  return value.toFixed(1);
};

const buildSummaryNote = () => {
  if (totals.matches === 0) {
    return "Log your first session to unlock insights.";
  }
  const avgMinutes = totals.minutes / totals.matches;
  const avgWins = totals.wins / totals.matches;
  return `Average per match: ${formatDecimal(avgMinutes)} mins, ${formatDecimal(
    avgWins
  )} games won.`;
};

const updateSummary = () => {
  summaryMatches.textContent = formatNumber(totals.matches);
  summaryMinutes.textContent = formatNumber(totals.minutes);
  summaryCalories.textContent = formatNumber(totals.calories);
  summaryWins.textContent = formatNumber(totals.wins);
  summaryNote.textContent = buildSummaryNote();
};

const getIntensityLabel = (caloriesPerMinute) => {
  if (caloriesPerMinute >= 12) {
    return "Power session";
  }
  if (caloriesPerMinute >= 9) {
    return "High tempo";
  }
  if (caloriesPerMinute >= 6) {
    return "Steady tempo";
  }
  return "Warm up";
};

const getReflectionNote = (matches, minutes, wins) => {
  const noteParts = [];
  if (matches >= 4) {
    noteParts.push("High volume day with strong match cadence.");
  }
  if (minutes >= 90) {
    noteParts.push("Excellent court time focus.");
  }
  if (wins >= matches && matches > 0) {
    noteParts.push("Winning form is trending up.");
  }
  if (noteParts.length === 0) {
    noteParts.push("Solid session. Keep building consistency.");
  }
  return noteParts.join(" ");
};

const buildCard = (data) => {
  const card = document.createElement("article");
  card.className = "reflection-card";

  const date = new Date();
  const dateLabel = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeLabel = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  card.innerHTML = `
    <div class="card-header">
      <div class="card-meta">
        <div class="avatar">RQ</div>
        <div>
          <p class="card-meta-title">RaqtIQ Reflection Card</p>
          <p class="card-meta-subtitle">${dateLabel} at ${timeLabel}</p>
        </div>
      </div>
      <span class="tag">${data.intensity}</span>
    </div>
    <div class="card-metrics">
      <div class="metric">
        <p class="metric-value">${data.matches}</p>
        <p class="metric-label">Matches</p>
      </div>
      <div class="metric">
        <p class="metric-value">${data.minutes}</p>
        <p class="metric-label">Minutes</p>
      </div>
      <div class="metric">
        <p class="metric-value">${data.calories}</p>
        <p class="metric-label">Calories</p>
      </div>
      <div class="metric">
        <p class="metric-value">${data.wins}</p>
        <p class="metric-label">Games won</p>
      </div>
    </div>
    <div class="insight-grid">
      <div class="insight">
        <p class="insight-label">Avg minutes per match</p>
        <p class="insight-value">${data.avgMinutes}</p>
      </div>
      <div class="insight">
        <p class="insight-label">Calories per minute</p>
        <p class="insight-value">${data.caloriesPerMinute}</p>
      </div>
      <div class="insight">
        <p class="insight-label">Games won per match</p>
        <p class="insight-value">${data.avgWins}</p>
      </div>
    </div>
    <p class="card-note">${data.note}</p>
  `;

  return card;
};

const handleSubmit = (event) => {
  event.preventDefault();

  const matches = Number.parseInt(form.matches.value, 10);
  const minutes = Number.parseInt(form.minutes.value, 10);
  const calories = Number.parseInt(form.calories.value, 10);
  const wins = Number.parseInt(form.wins.value, 10);

  if (
    !Number.isFinite(matches) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(calories) ||
    !Number.isFinite(wins) ||
    matches <= 0 ||
    minutes <= 0 ||
    calories < 0 ||
    wins < 0
  ) {
    message.textContent =
      "Please enter valid numbers to create a reflection card.";
    return;
  }

  const avgMinutes = minutes / matches;
  const caloriesPerMinute = minutes > 0 ? calories / minutes : 0;
  const avgWins = wins / matches;

  const cardData = {
    matches: formatNumber(matches),
    minutes: formatNumber(minutes),
    calories: formatNumber(calories),
    wins: formatNumber(wins),
    avgMinutes: `${formatDecimal(avgMinutes)} mins`,
    caloriesPerMinute: `${formatDecimal(caloriesPerMinute)} cal`,
    avgWins: `${formatDecimal(avgWins)}`,
    intensity: getIntensityLabel(caloriesPerMinute),
    note: getReflectionNote(matches, minutes, wins),
  };

  totals.matches += matches;
  totals.minutes += minutes;
  totals.calories += calories;
  totals.wins += wins;
  updateSummary();

  const card = buildCard(cardData);
  feed.prepend(card);
  emptyState.style.display = "none";
  message.textContent = "Reflection card created. Scroll down to view it.";
  form.reset();
};

const handleReset = () => {
  message.textContent = "Your reflection card will appear below.";
};

form.addEventListener("submit", handleSubmit);
form.addEventListener("reset", handleReset);
updateSummary();
