export const CITIES = [
  {
    id: "wroclaw",
    name: "Wrocław",
    current: { tempC: 3, condition: "cloudy" },
    details: {
      precipitation: { chancePct: 35, type: "deszcz", amountMm: 1.2 },
      wind: { speedKmh: 18, direction: "NE" },
      cloudsPct: 72,
    },
    forecast5d: [
      { day: "Pon", tempC: 2, condition: "rain" },
      { day: "Wto", tempC: 4, condition: "cloudy" },
      { day: "Śro", tempC: 5, condition: "sun" },
      { day: "Czw", tempC: 3, condition: "rain" },
      { day: "Pią", tempC: 1, condition: "snow" },
    ],
  },
  {
    id: "warszawa",
    name: "Warszawa",
    current: { tempC: 1, condition: "snow" },
    details: {
      precipitation: { chancePct: 55, type: "śnieg", amountMm: 2.8 },
      wind: { speedKmh: 22, direction: "N" },
      cloudsPct: 85,
    },
    forecast5d: [
      { day: "Pon", tempC: 0, condition: "snow" },
      { day: "Wto", tempC: 1, condition: "cloudy" },
      { day: "Śro", tempC: 2, condition: "cloudy" },
      { day: "Czw", tempC: 1, condition: "snow" },
      { day: "Pią", tempC: -1, condition: "snow" },
    ],
  },
  {
    id: "krakow",
    name: "Kraków",
    current: { tempC: 6, condition: "sun" },
    details: {
      precipitation: { chancePct: 10, type: "brak", amountMm: 0 },
      wind: { speedKmh: 12, direction: "W" },
      cloudsPct: 20,
    },
    forecast5d: [
      { day: "Pon", tempC: 6, condition: "sun" },
      { day: "Wto", tempC: 7, condition: "sun" },
      { day: "Śro", tempC: 5, condition: "cloudy" },
      { day: "Czw", tempC: 4, condition: "cloudy" },
      { day: "Pią", tempC: 3, condition: "rain" },
    ],
  },
  {
    id: "gdansk",
    name: "Gdańsk",
    current: { tempC: 4, condition: "rain" },
    details: {
      precipitation: { chancePct: 70, type: "deszcz", amountMm: 4.6 },
      wind: { speedKmh: 30, direction: "NW" },
      cloudsPct: 90,
    },
    forecast5d: [
      { day: "Pon", tempC: 4, condition: "rain" },
      { day: "Wto", tempC: 5, condition: "rain" },
      { day: "Śro", tempC: 3, condition: "cloudy" },
      { day: "Czw", tempC: 2, condition: "rain" },
      { day: "Pią", tempC: 3, condition: "cloudy" },
    ],
  },
  {
    id: "poznan",
    name: "Poznań",
    current: { tempC: 2, condition: "wind" },
    details: {
      precipitation: { chancePct: 25, type: "mżawka", amountMm: 0.6 },
      wind: { speedKmh: 35, direction: "E" },
      cloudsPct: 60,
    },
    forecast5d: [
      { day: "Pon", tempC: 2, condition: "wind" },
      { day: "Wto", tempC: 3, condition: "cloudy" },
      { day: "Śro", tempC: 2, condition: "rain" },
      { day: "Czw", tempC: 1, condition: "wind" },
      { day: "Pią", tempC: 0, condition: "snow" },
    ],
  },
];
