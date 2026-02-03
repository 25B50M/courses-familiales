interface Achat {
  id: string;
  nom: string;
  prix: number;
  date: string;
  utilisateurId: string;
}

// Récupérer tous les achats de l'utilisateur connecté
export const getAchats = (): Achat[] => {
  const achats = localStorage.getItem('achats');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  if (!achats) return [];
  
  const achatsUtilisateur = JSON.parse(achats).filter(
    (a: Achat) => a.utilisateurId === user.id
  );
  
  // Trier par date décroissante
  return achatsUtilisateur.sort((a: Achat, b: Achat) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

// Ajouter un nouvel achat
export const ajouterAchat = (achat: Omit<Achat, 'id' | 'utilisateurId'>) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (!user.id) throw new Error('Utilisateur non connecté');
  
  const achats = getAchats();
  const nouvelAchat = {
    ...achat,
    id: Date.now().toString(),
    utilisateurId: user.id,
  };
  
  localStorage.setItem('achats', JSON.stringify([...achats, nouvelAchat]));
  return nouvelAchat;
};

// Obtenir le top produit
export const getTopProduit = (): { produit: string; nombreAchats: number } => {
  const achats = getAchats();
  
  if (achats.length === 0) {
    return { produit: 'Aucun achat enregistré', nombreAchats: 0 };
  }
  
  const produits: Record<string, number> = {};
  
  achats.forEach((achat) => {
    produits[achat.nom] = (produits[achat.nom] || 0) + 1;
  });
  
  const topProduit = Object.entries(produits).reduce((a, b) => 
    a[1] > b[1] ? a : b
  );
  
  // Vérifier s'il y a une égalité
  const egalite = Object.entries(produits).filter(
    ([_, count]) => count === topProduit[1]
  );
  
  if (egalite.length > 1) {
    return { 
      produit: `Égalité entre ${egalite.map(e => e[0]).join(', ')}`, 
      nombreAchats: topProduit[1] 
    };
  }
  
  return { produit: topProduit[0], nombreAchats: topProduit[1] };
};

// Calculer le total des dépenses
export const getTotalDepenses = (): { total: number; message: string } => {
  const achats = getAchats();
  
  if (achats.length === 0) {
    return { total: 0, message: 'Aucun achat enregistré' };
  }
  
  const total = achats.reduce((sum, achat) => {
    const prix = Number(achat.prix);
    return isNaN(prix) ? sum : sum + prix;
  }, 0);
  
  return { 
    total: Number(total.toFixed(2)),
    message: `Total des dépenses : ${total.toFixed(2)} €`
  };
};
