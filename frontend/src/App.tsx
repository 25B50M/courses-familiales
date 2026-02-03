import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Vérifier l'état de connexion au chargement et à chaque changement de route
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (location.pathname !== '/login' && location.pathname !== '/register') {
      window.location.href = '/login';
    }
  }, [location]);

  // Ne pas afficher la navbar sur les pages de connexion et d'inscription
  const showNavbar = !['/login', '/register'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50">
      {showNavbar && <Navbar />}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-8">
          <Outlet context={{ user, setUser }} />
        </div>
      </div>
    </div>
  );
}

export default App;
