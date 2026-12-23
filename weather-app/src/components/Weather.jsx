import './weathernow.css'
import { getWeatherCondition } from '../weatherUtils.js'

export default function Weather({ city, forecast }) {
    const { current, current_units: units } = forecast
    const condition = getWeatherCondition(current.weather_code)
    const today = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${current.time.slice(0, 10)}T12:00:00Z`))
    const windUnit = units.wind_speed_10m === 'mp/h' ? 'mph' : units.wind_speed_10m
    const precipitationUnit = units.precipitation === 'inch' ? 'in' : units.precipitation

    const currentStats = [
        { className: 'feelsLike', title: 'Feels Like', value: `${Math.round(current.apparent_temperature)}${units.temperature_2m}` },
        { className: 'humidity', title: 'Humidity', value: `${Math.round(current.relative_humidity_2m)}${units.relative_humidity_2m}` },
        { className: 'wind', title: 'Wind', value: `${Math.round(current.wind_speed_10m)} ${windUnit}` },
        { className: 'precipitation', title: 'Precipitation', value: `${current.precipitation} ${precipitationUnit}` },
    ]

    return (
        <section className="currentForecast">
            <div className="currentConditions">
                <div className="currentConditionsHeader">
                    <h2>{city.name}</h2>
                    <p>{today}</p>
                </div>

                <div className="currentConditionsWeather">
                    <img src={`/assets/images/${condition.icon}`} alt={condition.description} />
                    <span>{Math.round(current.temperature_2m)}{units.temperature_2m}</span>
                </div>
            </div>

            <div className="currentForecastGrid">
                {currentStats.map(({ className, title, value }) => (
                    <div className={className} key={className}>
                        <h3>{title}</h3>
                        <span>{value}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
