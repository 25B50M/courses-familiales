import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Vérifier si l'utilisateur est connecté
  const isAuthenticated = localStorage.getItem('user') !== null;

  // Si l'utilisateur n'est pas authentifié, rediriger vers la page de connexion
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si l'utilisateur est authentifié, afficher les routes enfants
  return <Outlet />;
};

export default ProtectedRoute;
