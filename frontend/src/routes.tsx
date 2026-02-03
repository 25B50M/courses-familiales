import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from './App';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AjoutAchat from './components/AjoutAchat';
import HistoriqueAchats from './components/HistoriqueAchats';
import Statistiques from './components/Statistiques';
import ProtectedRoute from './components/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Navigate to="/dashboard/ajout-achat" replace />,
      },
      // Routes protégées
      {
        path: 'dashboard',
        element: <ProtectedRoute />,
        children: [
          {
            path: 'ajout-achat',
            element: <AjoutAchat />,
          },
          {
            path: 'historique',
            element: <HistoriqueAchats />,
          },
          {
            path: 'statistiques',
            element: <Statistiques />,
          },
          // Redirection pour les sous-routes non définies
          {
            path: '*',
            element: <Navigate to="/dashboard/ajout-achat" replace />,
          },
        ],
      },
    ],
  },
  // Routes publiques
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  // Redirection pour les routes inconnues
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
