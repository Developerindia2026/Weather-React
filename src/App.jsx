import "./App.css";
import SearchBox from "./component/search";
import WeatherInfo from "./component/weatherinfo";
import { useState } from "react";

function App() {
  let [weatherInfo, setWeatherInfo] = useState(null);

  return (
    <>
      <SearchBox setWeatherInfo={setWeatherInfo} />

      <WeatherInfo info={weatherInfo} />
    </>
  );
}

export default App;
