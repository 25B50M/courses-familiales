import React, { useState } from 'react';
import axios from 'axios';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

interface AjoutAchatProps {
  onAchatAjoute?: () => void;
}

const AjoutAchat = ({ onAchatAjoute }: AjoutAchatProps) => {
  const [nom, setNom] = useState('');
  const [prix, setPrix] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ nom?: string; prix?: string; date?: string }>({});

  const validateForm = () => {
    const newErrors: { nom?: string; prix?: string; date?: string } = {};
    if (!nom.trim()) newErrors.nom = 'Le nom du produit est requis';
    const prixNum = parseFloat(prix);
    if (isNaN(prixNum) || prixNum <= 0) newErrors.prix = 'Veuillez saisir un prix valide (> 0)';
    if (!date || isNaN(new Date(date).getTime())) newErrors.date = 'Veuillez saisir une date valide';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);
    if (!validateForm()) return;
    try {
      setIsLoading(true);
      const nomFormate = nom.trim().charAt(0).toUpperCase() + nom.trim().slice(1).toLowerCase();
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await axios.post('http://localhost:3001/api/achats', {
        nom: nomFormate,
        prix: parseFloat(prix),
        date_achat: date,
        utilisateurId: user.id
      });
      setNom('');
      setPrix('');
      setDate(new Date().toISOString().split('T')[0]);
      setErrors({});
      setSuccessMsg(`L'achat "${nomFormate}" a été ajouté avec succès !`);
      onAchatAjoute?.();
    } catch (error) {
      setErrorMsg("Une erreur est survenue lors de l'ajout de l'achat. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">Ajouter un achat</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="nom" className="block text-sm font-semibold text-gray-700 mb-1">
            Nom du produit <span className="text-red-500">*</span>
          </label>
          <input
            id="nom"
            type="text"
            className={`w-full p-3 border ${errors.nom ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800`}
            placeholder="Ex: Pommes"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
          {errors.nom && <p className="mt-1 text-sm text-red-600 flex items-center"><FaExclamationCircle className="mr-1" /> {errors.nom}</p>}
        </div>
        <div>
          <label htmlFor="prix" className="block text-sm font-semibold text-gray-700 mb-1">
            Prix (€) <span className="text-red-500">*</span>
          </label>
          <input
            id="prix"
            type="number"
            min="0"
            step="0.01"
            className={`w-full p-3 border ${errors.prix ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800`}
            placeholder="0.00"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            required
          />
          {errors.prix && <p className="mt-1 text-sm text-red-600 flex items-center"><FaExclamationCircle className="mr-1" /> {errors.prix}</p>}
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-1">
            Date d'achat <span className="text-red-500">*</span>
          </label>
          <input
            id="date"
            type="date"
            className={`w-full p-3 border ${errors.date ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800`}
            value={date}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          {errors.date && <p className="mt-1 text-sm text-red-600 flex items-center"><FaExclamationCircle className="mr-1" /> {errors.date}</p>}
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-lg text-white font-semibold shadow transition-colors duration-150 ${
            isLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600'
          }`}
        >
          {isLoading ? 'Ajout en cours...' : 'Ajouter l\'achat'}
        </button>
        {successMsg && (
          <div className="flex items-center mt-2 text-green-600 bg-green-50 border border-green-200 rounded p-2 text-sm"><FaCheckCircle className="mr-2" /> {successMsg}</div>
        )}
        {errorMsg && (
          <div className="flex items-center mt-2 text-red-600 bg-red-50 border border-red-200 rounded p-2 text-sm"><FaExclamationCircle className="mr-2" /> {errorMsg}</div>
        )}
      </form>
    </div>
  );
};

export default AjoutAchat;
