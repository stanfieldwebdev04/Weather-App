const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'
const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'

async function fetchJson(url, signal, requestName) {
    const response = await fetch(url, { signal })
    if (!response.ok) {
        throw new Error(`${requestName} failed (${response.status}). Please try again.`)
    }

    return response.json()
}

export async function searchLocation(query) {
    const params = new URLSearchParams({
        name: query,
        count: '1',
        language: 'en',
        format: 'json',
    })
    const data = await fetchJson(`${GEOCODING_ENDPOINT}?${params}`, undefined, 'Location search')
    const result = data.results?.[0]

    if (!result) {
        throw new Error(`No locations found for "${query}".`)
    }

    const locationParts = [result.name]
    if (result.admin1 && result.admin1 !== result.name) {
        locationParts.push(result.admin1)
    }
    if (result.country) {
        locationParts.push(result.country)
    }

    return {
        name: locationParts.join(', '),
        latitude: result.latitude,
        longitude: result.longitude,
    }
}

export async function fetchForecast(city, isImperial, signal) {
    const params = new URLSearchParams({
        latitude: String(city.latitude),
        longitude: String(city.longitude),
        timezone: 'auto',
        forecast_days: '7',
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation,weather_code',
        hourly: 'temperature_2m,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    })

    if (isImperial) {
        params.set('temperature_unit', 'fahrenheit')
        params.set('wind_speed_unit', 'mph')
        params.set('precipitation_unit', 'inch')
    }

    const data = await fetchJson(`${FORECAST_ENDPOINT}?${params}`, signal, 'Weather request')
    if (!data.current || !data.current_units || !data.hourly || !data.hourly_units || !data.daily || !data.daily_units) {
        throw new Error('The weather service returned incomplete forecast data.')
    }

    return data
}
