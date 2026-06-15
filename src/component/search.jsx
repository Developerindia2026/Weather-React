import TextField from "@mui/material/TextField";
import "../style/search.css";
import Button from "@mui/material/Button";
import { useState } from "react";
import WeatherInfo from "./weatherinfo";

function SearchBox({ setWeatherInfo }) {
  
  let [error, setError] = useState("");

  const URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "64abf93e3321656f93387ee7cb1ee455";

  let getWeather = async () => {
    try {
      let response = await fetch(`${URL}?q=${city}&appid=${API_KEY}`);

      if (!response.ok) {
        throw new Error("city not found");
      }

      let Jsonrespone = await response.json();
      console.log(Jsonrespone);
      let result = {
        name: Jsonrespone.name,
        temperature: Jsonrespone.main.humidity,
        temp_max: Jsonrespone.main.temp_max,
        temp_min: Jsonrespone.main.temp_min,
        weather: Jsonrespone.weather[0].description,
        main: Jsonrespone.weather[0].main,
      };
      setWeatherInfo(result);
      setError("");
    } catch (err) {
      setWeatherInfo(null);
      setError("❌ This city doesn't exist. Please check the spelling.");
    }
  };

  let [city, setcity] = useState("");

  let handleForm = (event) => {
    setcity(event.target.value);
  };

  function formmethod(event) {
    event.preventDefault();
    getWeather();
    setcity("");
  }

  return (
    <div className="search">
      <h1 className="heading-text">Weather Information APP</h1>

      <form onSubmit={formmethod} style={{marginTop: "60px"}} className="form-section">
        {/* textfeild  */}
        <TextField
          id="outlined-basic"
          label="CITY"
          variant="outlined"
          required
          onChange={handleForm}
          value={city}
        />

        <br></br>

        <Button variant="contained" type="submit">
          SUBMIT CITY
        </Button>
      </form>
      {error && <p style={{color: "red", marginTop: "50px", fontSize: "1.2rem"}}>{error}</p>}
    </div>
  );
}

export default SearchBox;
