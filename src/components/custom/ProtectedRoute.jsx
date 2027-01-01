import { getUser } from '@/lib/session';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const user = getUser();
  return user ? children : <Navigate to="/" />;
};

export default ProtectedRoute;
