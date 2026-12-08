import Header from "../components/layout/Header.jsx";
import ProductCard from "../components/product/ProductCard.jsx";
import ProductList from "../components/product/ProductList.jsx";
import Footer from "../components/layout/Footer.jsx";
import {produits} from "../data/produits.js";

export default function HomePage() {
    return (
        <>
        <Header />
        <main>
            <section id="articles">
                <h2>Mon catalogue</h2>
                <ProductList produits={produits} />
            </section>
        </main>
        <Footer />
        </>
    );
}