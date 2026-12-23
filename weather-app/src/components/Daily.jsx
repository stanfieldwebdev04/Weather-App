import './daily.css'
import { formatForecastDay, getWeatherCondition } from '../weatherUtils.js'

export default function Daily({ forecast }) {
    const { daily, daily_units: units } = forecast

    return (
        <section className="dailyForecast">
            <h4>Daily forecast</h4>

            <div className="dailyForecastGrid">
                {daily.time.map((date, index) => {
                    const condition = getWeatherCondition(daily.weather_code[index])

                    return (
                        <div className="dailyCard" key={date}>
                            <span className="dayOfWeek">{formatForecastDay(date)}</span>
                            <img src={`/assets/images/${condition.icon}`} alt={condition.description} />
                            <div className="dailyTemps">
                                <span className="tempHigh">{Math.round(daily.temperature_2m_max[index])}{units.temperature_2m_max}</span>
                                <span className="tempLow">{Math.round(daily.temperature_2m_min[index])}{units.temperature_2m_min}</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
