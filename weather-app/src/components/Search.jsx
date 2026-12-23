import { useState } from 'react'
import './search.css'

export default function Search({ onSearch }) {
    const [query, setQuery] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [searchError, setSearchError] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        const searchTerm = query.trim()
        if (!searchTerm) {
            setSearchError('Enter a city to search.')
            return
        }

        setIsSearching(true)
        setSearchError('')
        try {
            await onSearch(searchTerm)
            setQuery('')
        } catch (error) {
            setSearchError(error instanceof Error ? error.message : 'Unable to search for that location.')
        } finally {
            setIsSearching(false)
        }
    }

    return (
        <section className="searchContainer">
            <h1>How's the<br /> sky looking<br /> today?</h1>

            <form className="searchForm" onSubmit={handleSubmit}>
                <div className="searchSection">
                    <img src="/assets/images/icon-search.svg" alt="" />
                    <input
                        type="search"
                        placeholder="Search for a place..."
                        className="searchBar"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        aria-label="Search for a city"
                    />
                </div>
                <button className="submitSearch" type="submit" disabled={isSearching}>
                    {isSearching ? 'Searching...' : 'Search'}
                </button>
            </form>
            {searchError && <p className="searchError" role="alert">{searchError}</p>}
        </section>
    )
}
