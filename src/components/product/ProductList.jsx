import Product from './ProductCard.jsx';
import ProductCard from "./ProductCard.jsx";
import {produits} from "../../data/produits.js";

export default function ProductList(){
    return (
        <div className="card">
            {produits.map((produit) => (
                <ProductCard key={produit.id} {...produit} />
            ))}
        </div>
    )
}