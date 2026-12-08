const produits = [
    { id: 1, nom: "Carnet", prix: 8, categorie: "Papeterie" },
    { id: 2, nom: "Stylo", prix: 3, categorie: "Papeterie" },
    { id: 3, nom: "Gourde", prix: 18, categorie: "Accessoires" },
    { id: 4, nom: "Sac", prix: 25, categorie: "Accessoires" }
];

function DarkMode(){
    var darkModeButton = document.body;
    darkModeButton.classList.toggle("dark-mode");
}

// console.log(produits[0].nom);
// produits.forEach(function(produit) {
//     console.log(produit.nom);
// });

const resultat = produits.filter(function(produit){
    return produit.categorie === "Papeterie";
})

console.log(resultat);

const button = document.querySelector("#ajouterCarnet");
button.addEventListener("click", function(){
    alert("Carnet ajouté au panier !")
})