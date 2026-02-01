import { WeatherIcon } from "./WeatherIcon";
import "./ForecastList.css";

export function ForecastList({ forecast }) {
  return (
    <div className="forecast">
      {forecast.map((item) => (
        <div className="forecast__item" key={item.day}>
          <div className="forecast__day">{item.day}</div>
          <div className="forecast__icon">
            <WeatherIcon condition={item.condition} />
          </div>
          <div className="forecast__temp">{item.tempC}°C</div>
        </div>
      ))}
    </div>
  );
}
