import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login = (email, password) => {
        // Simulated login - frontend only
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    const mockUser = {
                        id: '1',
                        name: 'Arjun Sharma',
                        email: email,
                        role: 'Student',
                        avatar: null,
                        enrollmentId: 'TIET2024001'
                    };
                    setUser(mockUser);
                    setIsAuthenticated(true);
                    resolve({ success: true, user: mockUser });
                } else {
                    reject({ success: false, message: 'Invalid credentials' });
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
