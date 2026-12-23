export function getWeatherCondition(code) {
    if (code === 0) return { description: 'Clear sky', icon: 'icon-sunny.webp' }
    if (code === 1) return { description: 'Mainly clear', icon: 'icon-sunny.webp' }
    if (code === 2) return { description: 'Partly cloudy', icon: 'icon-partly-cloudy.webp' }
    if (code === 3) return { description: 'Overcast', icon: 'icon-overcast.webp' }
    if (code === 45 || code === 48) return { description: 'Fog', icon: 'icon-fog.webp' }
    if ([51, 53, 55, 56, 57].includes(code)) return { description: 'Drizzle', icon: 'icon-drizzle.webp' }
    if ([61, 63, 65, 80, 81, 82].includes(code)) return { description: 'Rain', icon: 'icon-rain.webp' }
    if ([66, 67, 71, 73, 75, 77, 85, 86].includes(code)) return { description: 'Snow', icon: 'icon-snow.webp' }
    if ([95, 96, 99].includes(code)) return { description: 'Thunderstorm', icon: 'icon-storm.webp' }

    return { description: 'Unknown conditions', icon: 'icon-overcast.webp' }
}

export function formatForecastDay(date) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`))
}

export function formatLongForecastDay(date) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`))
}

export function formatHour(dateTime) {
    const hour = Number(dateTime.slice(11, 13))
    const period = hour >= 12 ? 'PM' : 'AM'
    return `${hour % 12 || 12} ${period}`
}
