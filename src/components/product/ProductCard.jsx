import "./ProductCard.css"
export default function ProductCard({nom, url, prix, categorie, description}){
    return (
        <div>
            <img
                src={url}
                alt={nom} style={{ width: "100%" }}/>
            <h3 className="test">{nom}</h3>
            <p className="price">{prix}</p>
            <p className="test">{categorie}</p>
            <p className="test">{description}</p>
            <button id="ajouterCarnet">Ajouter au panier</button>
        </div>
    )
}