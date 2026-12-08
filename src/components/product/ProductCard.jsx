import "/src/components/product/ProductCard.css"
export default function ProductCard({nom, prix}){
    return (
        <div>
            <img
                src="https://imgs.search.brave.com/TzBseYYMNRI3Y7SWDjW1CmxfW59M2JCydYCRd5mmwVM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzA1/NjIvNjQ2Mi8yMjE2/L2ZpbGVzL0RFXzAz/SVBfTm90ZWJvb2tz/XzFfNTEyeC5qcGc_/dj0xNzg4MjYwNDk0"
                alt="Carnet" style={{ width: "100%" }}/>
            <h3 className="test">{nom}</h3>
            <p className="price">{prix}</p>
            <p className="test">Il est super ce carnet</p>
            <button id="ajouterCarnet">Ajouter au panier</button>
        </div>
    )
}