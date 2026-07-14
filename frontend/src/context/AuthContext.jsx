import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { API_BASE_URL } from '../App';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                // Sync user with backend after Firebase authentication
                try {
                    const response = await fetch(`${API_BASE_URL}/api/auth/sync-user`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            uid: user.uid,
                            email: user.email,
                            role: 'user'
                        })
                    });
                    
                    if (!response.ok) {
                        throw new Error(`Backend sync failed: ${response.status}`);
                    }
                    
                    console.log('✓ User synced with backend');
                } catch (err) {
                    console.error('✗ Error syncing user with backend:', err);
                    setError(err.message);
                }
            }
            setCurrentUser(user);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const login = (email, password) => {
        setError(null);
        return signInWithEmailAndPassword(auth, email, password).catch(err => {
            setError(err.message);
            throw err;
        });
    };

    const signup = (email, password) => {
        setError(null);
        return createUserWithEmailAndPassword(auth, email, password).catch(err => {
            setError(err.message);
            throw err;
        });
    };

    const logout = () => {
        setError(null);
        return signOut(auth);
    };

    const value = {
        currentUser,
        login,
        signup,
        logout,
        error
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
