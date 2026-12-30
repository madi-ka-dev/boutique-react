import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles,} from "./panier";
import type { Produit, LignePanier } from "./types";
import { Panier } from "./components/Panier";
import BarreFiltres from "./components/BarreFiltres";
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
                  <BarreFiltres
          recherche={recherche}
          categorie={categorie}
          onRechercheChange={setRecherche}
          onCategorieChange={setCategorie}
        />
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;