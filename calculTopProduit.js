/**
 * Calcule le produit le plus acheté à partir d'une liste d'achats
 * @param {Array} achats - Tableau des noms de produits achetés
 * @returns {Object} - Objet contenant le produit le plus acheté et son nombre d'occurrences
 */
function calculerTopProduit(achats) {
  if (!achats || achats.length === 0) {
    return { produit: null, nombreAchats: 0, message: 'Aucun achat enregistré' };
  }

  const compteur = {};
  let maxCount = 0;
  let topProduits = [];

  // Compter les occurrences de chaque produit
  achats.forEach(produit => {
    compteur[produit] = (compteur[produit] || 0) + 1;
    
    if (compteur[produit] > maxCount) {
      maxCount = compteur[produit];
      topProduits = [produit];
    } else if (compteur[produit] === maxCount) {
      topProduits.push(produit);
    }
  });

  // Gestion des égalités
  if (topProduits.length > 1) {
    return {
      produit: null,
      nombreAchats: maxCount,
      message: `Égalité entre les produits suivants avec ${maxCount} achats : ${topProduits.join(', ')}`
    };
  }

  return {
    produit: topProduits[0],
    nombreAchats: maxCount,
    message: `Le produit le plus acheté est ${topProduits[0]} (${maxCount} fois)`
  };
}

module.exports = { calculerTopProduit };
