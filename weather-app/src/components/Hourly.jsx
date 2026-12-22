import './hourly.css'
import { useState } from 'react'

const hourlyForecast = [
    { icon: 'icon-overcast.webp', condition: 'Cloudy', time: '3 PM', temp: 68 },
    { icon: 'icon-partly-cloudy.webp', condition: 'Partly cloudy', time: '4 PM', temp: 68 },
    { icon: 'icon-sunny.webp', condition: 'Sunny', time: '5 PM', temp: 68 },
    { icon: 'icon-overcast.webp', condition: 'Cloudy', time: '6 PM', temp: 66 },
    { icon: 'icon-rain.webp', condition: 'Rain', time: '7 PM', temp: 66 },
    { icon: 'icon-fog.webp', condition: 'Fog', time: '8 PM', temp: 64 },
    { icon: 'icon-rain.webp', condition: 'Rain', time: '9 PM', temp: 63 },
    { icon: 'icon-overcast.webp', condition: 'Cloudy', time: '10 PM', temp: 63 },
]

const days = [
    {day: 'Monday'},
    {day: 'Tuesday'},
    {day: 'Wednesday'},
    {day: 'Thursday'},
    {day: 'Friday'},
    {day: 'Saturday'},
    {day: 'Sunday'},
]

export default function Hourly() {
    const [menu, setMenu] = useState(false)
    const [selectedDay, setSelectedDay] = useState('Tuesday')

    const toggleMenu = () => {
        setMenu((prev) => !prev)
    }

    const selectDay = (day) => {
        setSelectedDay(day)
        setMenu(false)
    }

    return (
        <section className="hourlyForecast">
            <div className="hourlyForecastHeader">
                <h4>Hourly forecast</h4>
                <div className="hourlyDayPicker">
                    <button
                        onClick={toggleMenu}
                        className="hourlyDaySelect"
                        type="button"
                        aria-expanded={menu}
                        aria-controls="hourly-days-menu"
                    >
                        {selectedDay}
                        <img src="/assets/images/icon-dropdown.svg" alt="" />
                    </button>
                    {menu && (
                        <div className="daysMenu" id="hourly-days-menu" role="group" aria-label="Select forecast day">
                            {days.map(({ day }) => (
                                <button
                                    className={`day-container${selectedDay === day ? ' is-selected' : ''}`}
                                    key={day}
                                    type="button"
                                    aria-pressed={selectedDay === day}
                                    onClick={() => selectDay(day)}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="hourlyForecastList">
                {hourlyForecast.map(({ icon, condition, time, temp }) => (
                    <div className="hourlyForecastCard" key={time}>
                        <img src={`/assets/images/${icon}`} alt={condition} />
                        <span className="hourlyTime">{time}</span>
                        <span className="hourlyTemp">{temp}°</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
