import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import { ajouterAuPanier, nombreArticles, changerQuantite } from "./panier";
import type { Produit, LignePanier } from "./types";
import { Panier } from "./components/Panier";
function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
     function retirer(idProduit: number) {
    setPanier(panier.filter((ligne) => ligne.produit.id !== idProduit));
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;