import './daily.css'

const dailyForecast = [
    { day: 'Tue', condition: 'Rain', icon: 'icon-rain.webp', high: 68, low: 57 },
    { day: 'Wed', condition: 'Drizzle', icon: 'icon-drizzle.webp', high: 70, low: 59 },
    { day: 'Thu', condition: 'Sunny', icon: 'icon-sunny.webp', high: 75, low: 57 },
    { day: 'Fri', condition: 'Partly cloudy', icon: 'icon-partly-cloudy.webp', high: 77, low: 55 },
    { day: 'Sat', condition: 'Thunderstorm', icon: 'icon-storm.webp', high: 70, low: 59 },
    { day: 'Sun', condition: 'Rain', icon: 'icon-rain.webp', high: 77, low: 61 },
    { day: 'Mon', condition: 'Fog', icon: 'icon-fog.webp', high: 75, low: 59 },
]

export default function Daily() {
    return (
        <section className="dailyForecast">
            <h4>Daily forecast</h4>

            <div className="dailyForecastGrid">
                {dailyForecast.map(({ day, condition, icon, high, low }) => (
                    <div className="dailyCard" key={day}>
                        <span className="dayOfWeek">{day}</span>
                        <img src={`/assets/images/${icon}`} alt={condition} />

                        <div className="dailyTemps">
                            <span className="tempHigh">{high}°</span>
                            <span className="tempLow">{low}°</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
