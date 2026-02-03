const { calculerTopProduit } = require('./calculTopProduit');

describe('calculerTopProduit', () => {
  test('devrait retourner le produit le plus acheté', () => {
    const achats = ["pomme", "poire", "pomme"];
    const resultat = calculerTopProduit(achats);
    
    expect(resultat.produit).toBe("pomme");
    expect(resultat.nombreAchats).toBe(2);
    expect(resultat.message).toContain("Le produit le plus acheté est pomme (2 fois)");
  });

  test('devrait gérer une égalité entre plusieurs produits', () => {
    const achats = ["pomme", "poire", "pomme", "poire"];
    const resultat = calculerTopProduit(achats);
    
    expect(resultat.produit).toBeNull();
    expect(resultat.nombreAchats).toBe(2);
    expect(resultat.message).toContain("Égalité entre");
    expect(resultat.message).toContain("pomme");
    expect(resultat.message).toContain("poire");
  });

  test('devrait gérer un tableau vide', () => {
    const resultat = calculerTopProduit([]);
    
    expect(resultat.produit).toBeNull();
    expect(resultat.nombreAchats).toBe(0);
    expect(resultat.message).toBe('Aucun achat enregistré');
  });

  test('devrait gérer undefined ou null', () => {
    const resultat1 = calculerTopProduit(undefined);
    const resultat2 = calculerTopProduit(null);
    
    expect(resultat1.message).toBe('Aucun achat enregistré');
    expect(resultat2.message).toBe('Aucun achat enregistré');
  });
});
