import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaShoppingBag, FaEuroSign, FaCalendarAlt, FaExclamationTriangle } from 'react-icons/fa';

interface Achat {
  id: number;
  produit: string;
  prix: number;
  date_achat: string;
}

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(dateString).toLocaleDateString('fr-FR', options);
};

const HistoriqueAchats = () => {
  const [achats, setAchats] = useState<Achat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAchats = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const response = await axios.get(`http://localhost:3001/api/achats?utilisateurId=${user.id}`);
        // Tri du plus récent au plus ancien
        const sorted = [...response.data].sort((a, b) => new Date(b.date_achat).getTime() - new Date(a.date_achat).getTime());
        setAchats(sorted);
      } catch (e) {
        setError("Impossible de charger l'historique des achats. Base de données corrompue ou connexion perdue.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchAchats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto mt-10">
      <h2 className="text-3xl font-extrabold text-blue-700 mb-8 flex items-center gap-2">
        <FaShoppingBag className="text-blue-500" /> Historique des achats
      </h2>
      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl flex items-center gap-2 mb-6">
          <FaExclamationTriangle className="text-red-400 text-xl" /> {error}
        </div>
      ) : achats.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow text-center border border-gray-100">
          <p className="text-gray-500 text-lg">Aucun achat enregistré</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow border border-gray-100 bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  <FaShoppingBag className="inline mr-1 text-blue-400" /> Produit
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                  <FaEuroSign className="inline mr-1 text-green-500" /> Prix
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  <FaCalendarAlt className="inline mr-1 text-gray-400" /> Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {achats.map((achat) => (
                <tr key={achat.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-base font-medium text-gray-900">
                    {achat.produit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-right text-green-600 font-semibold">
                    {achat.prix.toFixed(2)} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-600">
                    {formatDate(achat.date_achat)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-50 text-green-700 border border-green-200">
                      Payé
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HistoriqueAchats;
