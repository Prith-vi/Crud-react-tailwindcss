import { useState, useEffect } from "react"
import axios from "axios"

export default function Weather() {

const [weatherData, setWeatherData] = useState(null)
const [loading, setLoading] = useState(true)
const [cityInput, setCityInput] = useState("")
const [showSearchBox, setShowSearchBox] = useState(false)
const [errorMessage, setErrorMessage] = useState("")
const api = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
useEffect(() => {
  if (!api) {
    setErrorMessage("API key missing in .env file")   
    setLoading(false)
     return
  }
  navigator.geolocation.getCurrentPosition(
  function(position) {
    const lat = position.coords.latitude
    const lon = position.coords.longitude
    getWeatherByCoords(lat, lon)
    },
  function() {
    getWeatherByCity("Chennai")
    }
  )
  },
[])

async function getWeatherByCoords(lat, lon) {
  setLoading(true)
  setErrorMessage("")
  try {
  const url = BASE_URL + "?lat=" + lat + "&lon=" + lon + "&units=metric&appid=" + api
  const response = await axios.get(url)
  console.log("weather response:", response.data)
  setWeatherData(response.data)
} 
catch (error) {
  console.log("error:", error.response)
  handleError(error)
  }

  setLoading(false)
}
async function getWeatherByCity(cityName) {
     setLoading(true)
  setErrorMessage("")

  try {
       const url = BASE_URL + "?q=" + cityName + "&units=metric&appid=" + api
  const response = await axios.get(url)
  console.log("weather response:", response.data)
  setWeatherData(response.data)
  setShowSearchBox(false)
  setCityInput("")
} 
catch (error) {console.log("error:", error.response)
  handleError(error)
}
setLoading(false)
}
function handleError(error) {
  if (!error.response) {
  setErrorMessage("No internet connection.")
  } 
  else if (error.response.status === 401) {
      setErrorMessage("Invalid API key.")
  } 
  else if (error.response.status === 404) {
      setErrorMessage("City not found.")
  } 
  else if (error.response.status === 429) {
      setErrorMessage("Too many requests.")
  } 
  else {
      setErrorMessage("Error " + error.response.status)
    }
}
function handleSearchSubmit(e) {
  e.preventDefault()
  if (cityInput === "") return
getWeatherByCity(cityInput)
}

if (loading) {
  return (
  <div className="mx-5 mt-3 rounded-2xl border border-white bg-zinc-800 px-5 py-4 flex items-center gap-3 text-zinc-400 text-sm">
    <i className="fa-solid fa-cloud animate-pulse"></i>
      <span>Fetching weather data</span>
    </div>
)
}
if (errorMessage) {
  return (
  <div className="mx-5 mt-3 rounded-2xl border border-red-500 bg-red-300 px-5 py-4 flex  gap-2">
    <div className="flex items-center gap-3 text-red-600 text-sm">
      <i className="fa-solid fa-triangle-exclamation"></i>
      <span >{errorMessage}</span>
    </div>
    <button onClick={function() { getWeatherByCity("Chennai") }}className="  text-m text-zinc-400 underline text-left w-fit">retry</button>
     </div>
  )
}
const cityAndCountry = weatherData.name + ", " + weatherData.sys.country
const temperature= Math.round(weatherData.main.temp)
const feelsLike= Math.round(weatherData.main.feels_like)
const humidity= weatherData.main.humidity
const windSpeed= Math.round(weatherData.wind.speed)
const description= weatherData.weather[0].description
const iconCode= weatherData.weather[0].icon
const iconUrl= "https://openweathermap.org/img/wn/" + iconCode + "@2x.png"

return (
  <div className="mx-5 mt-3 rounded-2xl border border-white/10 bg-linear-to-r from-zinc-750 to-zinc-800 backdrop-blur-sm px-5 py-3 flex items-center justify-between gap-4">
   <div className="flex items-center gap-3 flex-1 min-w-0">
    <img src={iconUrl} alt={description} className="w-12 h-12 -my-2 drop-shadow" />
    <div>
      <div className="flex items-baseline gap-2">
        <span className="text-white font-bold text-2xl">{temperature}°C</span>
        <span className="text-zinc-400 text-sm capitalize">{description}</span>
      </div>
      <p className="text-zinc-400 text-xs mt-0.5 flex items-center gap-1"><i className="fa-solid fa-location-dot text-[#C6BD8F]"></i>{cityAndCountry}</p>
      </div>
      <div className="hidden sm:flex items-center gap-4 ml-4 text-zinc-400 text-xs">
        <span className="flex items-center gap-1"><i className="fa-solid fa-droplet text-blue-400 text-[10px]"></i>{humidity}%</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-wind text-sky-400 text-[10px]"></i>{windSpeed} m/s</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-temperature-low text-orange-300 text-[10px]"></i>Feels {feelsLike}°C
          </span>
      </div>

      </div>

      <div className="flex items-center gap-2 shrink-0">

        {showSearchBox === true && (
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter city"
              value={cityInput}
              onChange={function(e) { setCityInput(e.target.value) }}
              className="px-3 py-1.5 bg-zinc-800 border border-white rounded-lg text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-[#C6BD8F] transition-all w-36"
            />
            <button type="submit" className="w-8 h-8 rounded-lg bg-[#C6BD8F] text-[#6b685b] hover:bg-[#C6BD8F] flex items-center justify-center text-sm">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
            <button
              type="button"
              onClick={function() { setShowSearchBox(false); setCityInput("") }}
              className="w-8 h-8 rounded-lg bg-zinc-700 text-zinc-400 hover:bg-zinc-700 flex items-center justify-center text-sm"
            ><i className="fa-solid fa-xmark"></i></button>
          </form>
        )}

        {showSearchBox === false && (
          <button
            onClick={function() { setShowSearchBox(true) }}
            className="w-8 h-8 rounded-lg bg-zinc-700/30 text-zinc-400 hover:bg-[#C6BD8F]/20 hover:text-[#C6BD8F] flex items-center justify-center text-sm"
          ><i className="fa-solid fa-magnifying-glass"></i></button>
        )}

      </div>

    </div>
  )
}

