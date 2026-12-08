import "/src/components/SearchBar/SearchBar.css"

export default function SearchBar() {
    return (
        <>
            <label htmlFor="recherche"></label>
            <input id="recherche" className="SearchArticle" type="search" placeholder="Rechercher..."/>
        </>
    )
}