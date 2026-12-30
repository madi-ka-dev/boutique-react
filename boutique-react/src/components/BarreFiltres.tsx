type Props = {
  recherche: string;
  categorie: string;
  onRechercheChange: (nouveauTexte: string) => void;
  onCategorieChange: (nouvelleCategorie: string) => void;
};

export default function BarreFiltres({ recherche, categorie, onRechercheChange, onCategorieChange }: Props) {
  return (
    <div className="filtres">
      <input
        type="search"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Rechercher un produit"
      />
      <select value={categorie} onChange={(e) => onCategorieChange(e.target.value)}>
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}