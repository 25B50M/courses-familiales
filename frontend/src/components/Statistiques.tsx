import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaShoppingCart, FaMoneyBillWave, FaEquals, FaExclamationTriangle } from 'react-icons/fa';

interface StatistiquesData {
  topProduit?: {
    produit: string;
    nombreAchats: number;
    egalite?: boolean;
  };
  totalDepenses?: {
    total: number;
    message: string;
    avertissement?: string;
  };
}

const Statistiques = () => {
  const [statistiques, setStatistiques] = useState<StatistiquesData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistiques = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [topProduit, totalDepenses] = await Promise.all([
        axios.get('http://localhost:3001/api/statistiques/top-produit'),
        axios.get('http://localhost:3001/api/statistiques/total-depenses'),
      ]);
      setStatistiques({
        topProduit: topProduit.data,
        totalDepenses: totalDepenses.data,
      });
    } catch (error) {
      setError('Impossible de charger les statistiques. Veuillez réessayer plus tard.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistiques();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[120px]">
        <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="mt-12 w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-extrabold text-blue-700 mb-10 text-center">Tableau de bord</h2>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700">
          <FaExclamationTriangle className="text-xl" /> {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col items-center">
          <div className="flex items-center mb-3 gap-2">
            <FaShoppingCart className="text-blue-500 text-2xl" />
            <h3 className="text-lg font-bold text-gray-700">Produit le plus acheté</h3>
          </div>
          <div className="flex flex-col items-center">
            {statistiques.topProduit?.egalite ? (
              <>
                <p className="text-2xl font-bold text-blue-600 mb-2 flex items-center gap-2">
                  <FaEquals className="text-xl text-blue-400" /> Égalité
                </p>
                <span className="text-gray-600 text-sm">Plusieurs produits ex-æquo</span>
              </>
            ) : statistiques.topProduit?.produit ? (
              <>
                <p className="text-2xl font-bold text-blue-600 mb-2">{statistiques.topProduit.produit}</p>
                <span className="text-green-600 font-semibold text-lg">{statistiques.topProduit.nombreAchats} achat{statistiques.topProduit.nombreAchats > 1 ? 's' : ''}</span>
              </>
            ) : (
              <p className="text-gray-500 text-base">Pas de données disponibles</p>
            )}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col items-center">
          <div className="flex items-center mb-3 gap-2">
            <FaMoneyBillWave className="text-green-500 text-2xl" />
            <h3 className="text-lg font-bold text-gray-700">Total des dépenses</h3>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-2xl font-bold text-green-600 mb-2">
              {typeof statistiques.totalDepenses?.total === 'number' ? statistiques.totalDepenses.total.toFixed(2) : '0.00'} €
            </p>
            <p className="text-gray-600 text-sm">
              {statistiques.totalDepenses?.message || 'Aucune dépense enregistrée'}
            </p>
            {statistiques.totalDepenses?.avertissement && (
              <div className="mt-2 text-yellow-700 bg-yellow-50 border border-yellow-200 rounded p-2 text-xs flex items-center gap-1"><FaExclamationTriangle /> {statistiques.totalDepenses.avertissement}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistiques;
