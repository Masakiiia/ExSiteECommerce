import Footer from "../components/layout/Footer.jsx";
import ProductList from "../components/product/ProductList.jsx";
import ProductFilter from "../components/product/ProductFilter.jsx";
import {useEffect, useState} from "react";
import useApi from "../hooks/useApi";
import {useRouteLoaderData} from "react-router";

export default function HomePage({ search, setSearch }) {
    const [categorie, setCategorie] = useState("Toutes");
    const [produits, setProduits] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/produits")
            .then(res => res.json())
            .then(data => setProduits(data))
            .catch(err => console.error(err));
    }, [])

    const visibles = produits.filter((p) =>
        categorie === "Toutes" || p.categorie === categorie
    );
    const total = visibles.reduce((somme, p) => somme + p.prix, 0);

    return (
        <>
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