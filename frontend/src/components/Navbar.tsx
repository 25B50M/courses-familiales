import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-blue-600">
              🛒 Gestion des Courses Familiales
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            {user?.name && (
              <>
                <button
                  onClick={() => navigate('/dashboard/ajout-achat')}
                  className="px-4 py-2 text-sm font-medium rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  Ajouter un achat
                </button>
                <button
                  onClick={() => navigate('/dashboard/historique')}
                  className="px-4 py-2 text-sm font-medium rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  Historique
                </button>
                <button
                  onClick={() => navigate('/dashboard/statistiques')}
                  className="px-4 py-2 text-sm font-medium rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
                >
                  Statistiques
                </button>
                <span className="text-gray-700 ml-2">
                  Connecté en tant que <span className="font-medium">{user.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ml-2"
                >
                  Déconnexion
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
