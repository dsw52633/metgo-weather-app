import { useCallback, useEffect, useMemo, useState } from "react";
import { CITIES } from "./data/mockWeather";
import { CityCard } from "./components/CityCard";
import { CityDetails } from "./components/CityDetails";
import "./App.css";

function App() {
  const [selectedCityId, setSelectedCityId] = useState(null);

  // useMemo: wyliczamy wybrane miasto tylko gdy zmieni się id
  const selectedCity = useMemo(() => {
    return CITIES.find((c) => c.id === selectedCityId) ?? null;
  }, [selectedCityId]);

  // useCallback: stabilne referencje funkcji
  const handleSelect = useCallback((id) => {
    setSelectedCityId(id);
  }, []);

  const handleBack = useCallback(() => {
    setSelectedCityId(null);
  }, []);

  // useEffect: zapis/odczyt ostatnio wybranego miasta (wymóg useEffect + praktyczne)
  useEffect(() => {
    const saved = localStorage.getItem("selectedCityId");
    if (saved) setSelectedCityId(saved);
  }, []);

  useEffect(() => {
    if (selectedCityId) localStorage.setItem("selectedCityId", selectedCityId);
    else localStorage.removeItem("selectedCityId");
  }, [selectedCityId]);

  return (
    <div className="app">
      <h1 className="app__title">MetoGo App</h1>

      {!selectedCity && (
        <>
          <h2 className="app__subtitle">Home</h2>
          <div className="app__list">
            {CITIES.map((city) => (
              <CityCard key={city.id} city={city} onSelect={handleSelect} />
            ))}
          </div>
        </>
      )}

      {selectedCity && <CityDetails city={selectedCity} onBack={handleBack} />}
    </div>
  );
}

export default App;
