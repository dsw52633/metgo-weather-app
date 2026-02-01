import { ForecastList } from "./ForecastList";
import { WeatherIcon, translateCondition } from "./WeatherIcon";
import "./CityDetails.css";

export function CityDetails({ city, onBack }) {
  return (
    <div className="details">
      <button className="details__back" onClick={onBack}>
        ← Wróć
      </button>

      <h2 className="details__title">
        <WeatherIcon condition={city.current.condition} />
        {city.name}
      </h2>

      <div className="details__grid">
        <div className="details__box">
          <h3>Aktualnie</h3>
          <p>
            Temperatura: <strong>{city.current.tempC}°C</strong>
          </p>
          <p>
            Warunki: <strong>{translateCondition(city.current.condition)}</strong>
          </p>
        </div>

        <div className="details__box">
          <h3>Opady</h3>
          <p>
            Szansa: <strong>{city.details.precipitation.chancePct}%</strong>
          </p>
          <p>
            Rodzaj: <strong>{city.details.precipitation.type}</strong>
          </p>
          <p>
            Ilość: <strong>{city.details.precipitation.amountMm} mm/m²</strong>
          </p>
        </div>

        <div className="details__box">
          <h3>Wiatr</h3>
          <p>
            Prędkość: <strong>{city.details.wind.speedKmh} km/h</strong>
          </p>
          <p>
            Kierunek: <strong>{city.details.wind.direction}</strong>
          </p>
        </div>

        <div className="details__box">
          <h3>Zachmurzenie</h3>
          <p>
            <strong>{city.details.cloudsPct}%</strong>
          </p>
        </div>
      </div>

      <h3>Prognoza 5 dni</h3>
      <ForecastList forecast={city.forecast5d} />
    </div>
  );
}
