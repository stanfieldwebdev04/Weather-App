import Header from './components/Header.jsx'
import Search from './components/Search.jsx'
import Weather from './components/Weather.jsx'
import Daily from './components/Daily.jsx'
import Hourly from './components/Hourly.jsx'

export default function App() {
    return (
        <main>
            <Header />
            <Search />
            <Weather />
            <Daily />
            <Hourly />
            <footer className="attribution">
                Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
                Coded by <a href="https://stanfieldweb.dev">Caleb Stanfield</a> in React.
            </footer>
        </main>
    )
}