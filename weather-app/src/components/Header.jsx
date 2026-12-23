import { useState } from 'react'
import "./header.css"

export default function Header({ isImperial, onToggleUnitSystem }) {
    const [menu, setMenu] = useState(false)
    const toggleMenu = () => {
        setMenu((prev) => !prev)
    }

    return (
        <section className="header">
            <div className="weatherLogo">
                <img src="/assets/images/logo.svg" alt="Weather Now" />
            </div>

            <div className="unitDropdown">
                <button onClick={toggleMenu} className="unit-select" type="button" aria-expanded={menu} aria-haspopup="menu"><img className="dropdown-gear" src="/assets/images/icon-units.svg" alt="" /> Units <img className="dropdown-arrow" src="/assets/images/icon-dropdown.svg" alt="" /></button>

                {menu && (
                    <div className="menu-container">
                        <button
                            className="switch-units"
                            onClick={() => {
                                setMenu(false)
                                onToggleUnitSystem()
                            }}
                            type="button"
                        >
                            Switch to {isImperial ? "Metric" : "Imperial"}
                        </button>
                        <ul className="options">
                            <fieldset className="temperature-field">
                                <legend>Temperature</legend>
                                <li className={isImperial ? "" : "is-selected"}>Celsius (°C)</li>
                                <li className={isImperial ? "is-selected" : ""}>Fahrenheit (°F)</li>
                            </fieldset>

                            <fieldset className="wind-speed-field">
                                <legend>Wind Speed</legend>
                                <li className={isImperial ? "" : "is-selected"}>km/h</li>
                                <li className={isImperial ? "is-selected" : ""}>mph</li>
                            </fieldset>

                            <fieldset className="prep-field">
                                <legend>Precipitation</legend>
                                <li className={isImperial ? "" : "is-selected"}>Millimeters (mm)</li>
                                <li className={isImperial ? "is-selected" : ""}>Inches (in)</li>
                            </fieldset>
                        </ul>
                    </div>
                )}
            </div>
        </section>
    )
}