import { translateCondition } from "../constants/translateCondition";
import { WeatherIcon } from "./WeatherIcon";
import "./CityCard.css";

export function CityCard({ city, onSelect }) {
  return (
    <button className="cityCard" onClick={() => onSelect(city.id)}>
      <div className="cityCard_top">
        <WeatherIcon condition={city.current.condition} />
        <strong>{city.name}</strong>
      </div>

      <div className="cityCard_row">
        Temperatura: <strong>{city.current.tempC}°C</strong>
      </div>

      <div className="cityCard_row">
        Warunki: <strong>{translateCondition(city.current.condition)}</strong>
      </div>
    </button>
  );
}
