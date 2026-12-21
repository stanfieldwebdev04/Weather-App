import { useState } from 'react'
import "./header.css"

export default function Header() {
    const [menu, setMenu] = useState(false)
    const toggleMenu = () => {
        setMenu((prev) => !prev)
    }

    return (
        <section className="header">
            <div className="weatherLogo">
                <img src="/assets/images/logo.svg" />
            </div>

            <div className="unitDropdown">
                <button onClick={toggleMenu} className="unit-select" aria-expanded={menu} aria-haspopup="menu"><img src="/assets/images/icon-units.svg" /> Units <img src="/assets/images/icon-dropdown.svg" /></button>

                {menu && (
                    <div className="menu-container">
                        <button>Switch to Imperial</button>
                        <ul className="options">
                            <fieldset className="temperature-field">
                                <legend>Temperature</legend>
                                <li id="temperature">Celsius (°C)</li>
                                <li id="temperature">Fahrenheit (°F)</li>
                            </fieldset>

                            <fieldset className="wind-speed-field">
                                <legend>Wind Speed</legend>
                                <li id="wind-speed">km/h</li>
                                <li id="wind-speed">mph</li>
                            </fieldset>

                            <fieldset className="prep-field">
                                <legend>Precipitation</legend>
                                <li id="prep">Millimeters (mm)</li>
                                <li id="prep">Inches (in)</li>
                            </fieldset>
                        </ul>
                    </div>
                )}
            </div>
        </section>
    )
}