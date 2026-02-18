import { useState, useCallback,useEffect } from "react";
import "./App.css";

function App() {
  const [data, setdata] = useState({});
  const [load, setload] = useState(false);
  const [city, setcity] = useState("London");

  const fetchdata = useCallback(() => {
    if (!city) return;

    setload(true);

    fetch(`https://wttr.in/${city}?format=j1`)
      .then((res) => res.json())
      .then((res) => {
        setdata(res);
        setload(false);
      })
      .catch((err) => {
        console.log(err);
        setload(false);
      });
  }, [city]);

  const weather = data?.current_condition?.[0];

  return (
    <div
      className="w-full h-screen bg-cover bg-center flex justify-center items-center"
      style={{
        backgroundImage:
          "url(https://cdn.pixabay.com/photo/2017/06/14/08/20/map-of-the-world-2401458_1280.jpg)",
      }}
    >
      <div className="w-80 h-96 bg-white p-6 rounded-3xl shadow-lg text-center">

        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setcity(e.target.value)}
          className="mt-4 px-3 py-2 bg-black text-white rounded w-full"
        />

        <button
          onClick={fetchdata}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          Search
        </button>

        <div className="mt-6">
          {load && <p>Loading...</p>}

          {!load && weather && (
            <>
              <h2 className="text-xl font-bold">{city}</h2>
              <p className="text-4xl font-bold">{weather.temp_C}°C</p>
              <p>{weather.weatherDesc[0].value}</p>
              <p>Humidity: {weather.humidity}%</p>
              <p>Feels Like: {weather.FeelsLikeC}°C</p>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
