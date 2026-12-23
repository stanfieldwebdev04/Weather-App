import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Search from './components/Search.jsx'
import Weather from './components/Weather.jsx'
import Daily from './components/Daily.jsx'
import Hourly from './components/Hourly.jsx'
import { fetchForecast, searchLocation } from './weatherApi.js'

const DEFAULT_CITY = { name: 'Berlin, Germany', latitude: 52.52, longitude: 13.405 }

export default function App() {
    const [city, setCity] = useState(DEFAULT_CITY)
    const [weather, setWeather] = useState(null)
    const [weatherError, setWeatherError] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const [isImperial, setIsImperial] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        async function loadForecast() {
            setIsLoading(true)
            setWeatherError('')

            try {
                const forecast = await fetchForecast(city, isImperial, controller.signal)
                setWeather(forecast)
            } catch (error) {
                if (controller.signal.aborted) {
                    return
                }
                setWeather(null)
                setWeatherError(error instanceof Error ? error.message : 'Unable to load the weather forecast.')
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        loadForecast()
        return () => controller.abort()
    }, [city, isImperial])

    async function handleSearch(query) {
        const location = await searchLocation(query)
        setWeather(null)
        setCity(location)
    }

    function toggleUnits() {
        setWeather(null)
        setIsImperial((current) => !current)
    }

    return (
        <main>
            <Header isImperial={isImperial} onToggleUnitSystem={toggleUnits} />
            <Search onSearch={handleSearch} />
            {isLoading && <p role="status">Loading weather forecast...</p>}
            {weatherError && <p role="alert">{weatherError}</p>}
            {weather && (
                <>
                    <Weather city={city} forecast={weather} />
                    <Daily forecast={weather} />
                    <Hourly forecast={weather} />
                </>
            )}
            <footer className="attribution">
                Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>.
                Coded by <a href="https://stanfieldweb.dev">Caleb Stanfield</a> in React.
                Weather data by <a href="https://open-meteo.com/">Open-Meteo</a>.
            </footer>
        </main>
    )
}
