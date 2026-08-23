import { useEffect, useContext, createContext, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";

interface UserContextType {
    user: any;
    refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('User must be within the provider');
    }
    return context;
}

export const UserProvider = ({ children }: {children: ReactNode}) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const fetchUser = async() => {
        try {
            const response = await fetch (`${import.meta.env.VITE_APP_API_URL}auth/middleware/authentication`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            const request = await response.json();
            if (!response.ok || request.success === false) {
                setUser(null);
                navigate('/account/login');
                return;
            }

            setUser(request.data);
        }

        catch (error) {
            setUser(null);
        }
    }

    useEffect(() => {
        fetchUser();
    }, [])

    const value = {
        user,
        refreshUser: fetchUser
    };

    return (
        <UserContext.Provider value={value}>
            { children }
        </UserContext.Provider>
    )
}