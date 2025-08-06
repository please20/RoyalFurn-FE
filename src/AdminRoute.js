import Cookies from 'js-cookie';
import { Navigate } from 'react-router-dom';

export default function AdminRoute({ children }) {
  const token = Cookies.get('mycookie');
  const user = token ? JSON.parse(token) : null;

  if (!user?.isloggedin || user?.Role !== 'Admin') {
    return <Navigate to="/login" replace />;
  }

  return children;
}
