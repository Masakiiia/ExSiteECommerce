import "/src/components/product/ProductCard.css"
export default function ProductCard({nom, url, prix}){
    return (
        <div>
            <img
                src={url}
                alt={nom} style={{ width: "100%" }}/>
            <h3 className="test">{nom}</h3>
            <p className="price">{prix}</p>
            <p className="test">Il est super ce carnet</p>
            <button id="ajouterCarnet">Ajouter au panier</button>
        </div>
    )
}