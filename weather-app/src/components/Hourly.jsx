import './hourly.css'
import { useState } from 'react'
import { formatForecastDay, formatHour, formatLongForecastDay, getWeatherCondition } from '../weatherUtils.js'

export default function Hourly({ forecast }) {
    const [menu, setMenu] = useState(false)
    const [selectedDate, setSelectedDate] = useState('')
    const { current, daily, hourly, hourly_units: units } = forecast
    const activeDate = daily.time.includes(selectedDate) ? selectedDate : daily.time[0]
    const availableHours = hourly.time
        .map((time, index) => ({ time, index }))
        .filter(({ time }) => time.startsWith(activeDate))
        .filter(({ time }) => activeDate !== current.time.slice(0, 10) || time >= current.time)
        .slice(0, 8)
    const visibleHours = availableHours.length
        ? availableHours
        : hourly.time
            .map((time, index) => ({ time, index }))
            .filter(({ time }) => time.startsWith(activeDate))
            .slice(0, 8)

    function selectDate(date) {
        setSelectedDate(date)
        setMenu(false)
    }

    return (
        <section className="hourlyForecast">
            <div className="hourlyForecastHeader">
                <h4>Hourly forecast</h4>
                <div className="hourlyDayPicker">
                    <button
                        onClick={() => setMenu((open) => !open)}
                        className="hourlyDaySelect"
                        type="button"
                        aria-expanded={menu}
                        aria-controls="hourly-days-menu"
                    >
                        {activeDate === daily.time[0]
                            ? 'Today'
                            : formatLongForecastDay(activeDate)}
                        <img src="/assets/images/icon-dropdown.svg" alt="" />
                    </button>
                    {menu && (
                        <div className="daysMenu" id="hourly-days-menu" role="group" aria-label="Select forecast day">
                            {daily.time.map((date) => (
                                <button
                                    className={`day-container${activeDate === date ? ' is-selected' : ''}`}
                                    key={date}
                                    type="button"
                                    aria-pressed={activeDate === date}
                                    onClick={() => selectDate(date)}
                                >
                                    {date === daily.time[0]
                                        ? 'Today'
                                        : formatLongForecastDay(date)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="hourlyForecastList">
                {visibleHours.map(({ time, index }) => {
                    const condition = getWeatherCondition(hourly.weather_code[index])

                    return (
                        <div className="hourlyForecastCard" key={time}>
                            <img src={`/assets/images/${condition.icon}`} alt={condition.description} />
                            <span className="hourlyTime">{formatHour(time)}</span>
                            <span className="hourlyTemp">{Math.round(hourly.temperature_2m[index])}{units.temperature_2m}</span>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
