import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles,} from "./panier";
import type { Produit, LignePanier } from "./types";
import { Panier } from "./components/Panier";
function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
    const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
     function retirer(idProduit: number) {
    setPanier(panier.filter((ligne) => ligne.produit.id !== idProduit));
  }
      const produitsAffiches = catalogue.filter((produit) => {
    const correspondCategorie = categorie === "toutes" || produit.categorie === categorie;
    const correspondRecherche = produit.nom.toLowerCase().includes(recherche.trim().toLowerCase());
    return correspondCategorie && correspondRecherche;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
                    <div className="filtres">
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un produit"
            />
            <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;