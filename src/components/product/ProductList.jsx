import ProductCard from "./ProductCard.jsx";
export default function ProductList({produits, search}){
    const filteredProduits = produits.filter(produit =>
        produit.nom.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <div className="card">
            {filteredProduits.map((produit) => (
                <ProductCard key={produit.id} {...produit} />
            ))}
        </div>
    )
}