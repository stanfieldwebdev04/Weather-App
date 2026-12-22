import './search.css'

export default function Search() {
    return (
        <section className="searchContainer">
            <h1>How's the<br /> sky looking<br /> today?</h1>

            <div className="searchSection">
                <img src="./public/assets/images/icon-search.svg" />
                <input type="text" placeholder="Search for a place..." className="searchBar" />
            </div>

            <button className="submitSearch">Search</button>
        </section>
    )
}