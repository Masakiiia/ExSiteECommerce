import Header from "../components/layout/Header.jsx";
import ProductList from "../components/product/ProductList.jsx";
import Footer from "../components/layout/Footer.jsx";
import {produits} from "../data/produits.js";
import ProductFilter from "../components/product/ProductFilter.jsx";
import {useEffect, useState} from "react";

export default function HomePage({search, setSearch}) {
    const [categorie, setCategorie] = useState("Toutes");
    const visibles = produits.filter((p) =>
        categorie === "Toutes" || p.categorie === categorie
    );
    const total = visibles.reduce(
        (somme, produit) => somme + produit.prix,
        0
    );
    return (
        <>
        <Header search={search} setSearch={setSearch} />
        <main>
            <section id="articles">
                <h2>Mon catalogue</h2>
                <ProductFilter categorie={categorie} onCategorieChange={setCategorie} />
                <p role="status" aria-live="polite">
                    {visibles.length} produit(s) — {total} €
                </p>
                <ProductList produits={visibles} search={search} />
            </section>
        </main>
        <Footer />
        </>
    );
}