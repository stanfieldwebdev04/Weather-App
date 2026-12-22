import './weathernow.css'


const currentForecast = [
    { className: "feelsLike", title: "Feels Like", value: "64°"},
    { className: "humidity", title: "Humidity", value: "46%"},
    { className: "wind", title: "Wind", value: "9 mph"},
    { className: "precipitation", title: "Precipitation", value: "0 in"}
]

export default function Weather() {
    const currentDate = Date.now()

    const formattedDate = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(currentDate)

    return (
        <section className="currentForecast">
            <div className="currentConditions">
                <div className="currentConditionsHeader">
                    <h2>Berlin, Germany</h2>
                    <p>{formattedDate}</p>
                </div>

                <div className="currentConditionsWeather">
                    <img src="./public/assets/images/icon-sunny.webp" />
                    <span>68°</span>
                </div>
            </div>


            <div className="currentForecastGrid">
                {currentForecast.map(({ className, title, value }) => (
                    <div className={className}>
                        <h3>{title}</h3>
                        <span>{value}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}