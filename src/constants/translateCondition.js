import { WEATHER_CONDITIONS_PL } from "../constants/weatherConditions";

export function translateCondition(condition) {
  return WEATHER_CONDITIONS_PL[condition] || condition;
}
