import "./SearchBar.css";

export default function SearchBar({ search, setSearch }) {
    return (
        <>
            <label htmlFor="search-bar"></label>
            <input
                id="recherche"
                className="SearchArticle"
                type="search"
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </>
    );
}