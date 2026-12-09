import "./ProductFilter.css"
export default function ProductFilters({ categorie, onCategorieChange }) {
    return (
        <div className="controls">
            <label htmlFor="categorie">Catégorie</label>
            <select
                id="categorie"
                value={categorie}
                onChange={(e) => onCategorieChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="Papeterie">Papeterie</option>
                <option value="Accessoires">Accessoires</option>
            </select>
        </div>
    );
}