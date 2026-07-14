import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children }) {
    const { currentUser } = useAuth();
    
    // Check for demo mode
    const demoUser = localStorage.getItem('demoUser');
    
    if (!currentUser && !demoUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
