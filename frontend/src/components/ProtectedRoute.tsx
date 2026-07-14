import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem('task-app-token');
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
