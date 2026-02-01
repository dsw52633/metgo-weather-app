const CONDITIONS_PL = {
  sun: "Słonecznie",
  cloudy: "Pochmurno",
  rain: "Deszcz",
  snow: "Śnieg",
  wind: "Wietrznie",
};

const ICONS = {
  sun: "☀️",
  cloudy: "☁️",
  rain: "🌧️",
  snow: "❄️",
  wind: "💨",
};

export function WeatherIcon({ condition, showText = false }) {
  const label = CONDITIONS_PL[condition] ?? condition;
  const icon = ICONS[condition] ?? "🌡️";

  return (
    <span title={label}>
      {icon} {showText && label}
    </span>
  );
}

export function translateCondition(condition) {
  return CONDITIONS_PL[condition] ?? condition;
}
