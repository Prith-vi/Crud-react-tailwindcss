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
    <div className="mx-3 sm:mx-5 mt-3 rounded-2xl border border-white/20 bg-zinc-800/60 px-4 py-3 flex items-center gap-3 text-zinc-400 text-sm">
      <i className="fa-solid fa-cloud animate-pulse"></i>
      <span>Fetching weather</span>
    </div>
)
}

if (errorMessage) {
  return (
    <div className="mx-3 sm:mx-5 mt-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-red-400 text-sm">
      <i className="fa-solid fa-triangle-exclamation flex-shrink-0"></i>
      <span>{errorMessage}</span>
      </div>
      <button onClick={() => getWeatherByCity("Chennai")}className="text-xs text-zinc-400 underline flex-shrink-0">retry</button>
      </div>
    )}

const cityAndCountry = weatherData.name + ", " + weatherData.sys.country
const temperature= Math.round(weatherData.main.temp)
const feelsLike= Math.round(weatherData.main.feels_like)
const humidity= weatherData.main.humidity
const windSpeed= Math.round(weatherData.wind.speed)
const description= weatherData.weather[0].description
const iconCode= weatherData.weather[0].icon
const iconUrl= "https://openweathermap.org/img/wn/" + iconCode + "@2x.png"

return (
 <div className="mx-3 sm:mx-5 mt-3 rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-800/60 to-zinc-900/60 backdrop-blur-sm px-3 sm:px-5 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
  <img src={iconUrl} alt={description} className="w-10 h-10 sm:w-12 sm:h-12 -my-1 drop-shadow flex-shrink-0"/>
  <div className="min-w-0">
  <div className="flex items-baseline gap-1 sm:gap-2 flex-wrap">
    <span className="text-white font-bold text-xl sm:text-2xl leading-none">{temperature}°C</span>
    <span className="text-zinc-400 text-xs sm:text-sm capitalize">{description}</span>
  </div>
  <p className="text-zinc-400 text-xs mt-0.5 flex items-center gap-1 truncate"><i className="fa-solid fa-location-dot text-[#C6BD8F] flex-shrink-0"></i>
  {cityAndCountry}</p></div>
  <div className="hidden md:flex items-center gap-3 lg:gap-4 ml-3 text-zinc-400 text-xs flex-shrink-0">
    <span className="flex items-center gap-1">
    <i className="fa-solid fa-droplet text-blue-400"></i>{humidity}%</span>
    <span className="flex items-center gap-1">
    <i className="fa-solid fa-wind text-sky-400"></i>{windSpeed} m/s</span>
    <span className="flex items-center gap-1">
    <i className="fa-solid fa-temperature-low text-orange-300"></i>Feels {feelsLike}°C</span>
    </div>

  </div>
 <div className="flex items-center gap-2 flex-shrink-0">
  {showSearchBox === true && (
   <form onSubmit={handleSearchSubmit} className="flex items-center gap-1 sm:gap-2">
    <input type="text" placeholder="City name..." value={cityInput} onChange={e => setCityInput(e.target.value)} autoFocus className="w-24 sm:w-36 px-2 sm:px-3 py-1.5 bg-zinc-800 border border-white/20 rounded-lg text-white text-xs sm:text-sm placeholder-zinc-500 focus:outline-none focus:border-[#C6BD8F] transition-all"/>
    <button type="submit" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#C6BD8F]/20 text-[#C6BD8F] hover:bg-[#C6BD8F]/35 flex items-center justify-center text-xs sm:text-sm transition-colors">
    <i className="fa-solid fa-magnifying-glass"></i></button>
    <button type="button" onClick={() =>{setShowSearchBox(false); setCityInput("")}}className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-700/40 text-zinc-400 hover:bg-zinc-700/60 flex items-center justify-center text-xs sm:text-sm transition-colors">
    <i className="fa-solid fa-xmark"></i></button>
  </form>
)}
{showSearchBox === false && (<button onClick={() => setShowSearchBox(true)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-zinc-700/30 text-zinc-400 hover:bg-[#C6BD8F]/20 hover:text-[#C6BD8F] flex items-center justify-center text-xs sm:text-sm transition-colors">
  <i className="fa-solid fa-magnifying-glass"></i></button>)}
   </div>
</div>
  )
}