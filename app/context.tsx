
import { User } from "@/utils/types/general";
import { useState, createContext } from "react";
import { getUserDetail as getAuthDetails } from "./api/auth";

interface UserContextType {
    isShowingNotifications: boolean;
    displayNotifications: () => void;
    hideNotifications: () => void;
    getUserDetails: () => void;
    removeUserDetails: () => void;
    userDetails?: User | null;
}

export const UserContext = createContext<UserContextType>({
    userDetails: null,
    getUserDetails: () => {},
    removeUserDetails: () => {},
    isShowingNotifications: false,
    displayNotifications: () => {},
    hideNotifications: () => {}
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [userDetails, setUserDetails] = useState<User | undefined | null>(null);
    const [isShowingNotifications, setIsShowingNotifications] = useState(false);

    const displayNotifications = () => {
        setIsShowingNotifications(true);
    };
    const hideNotifications = () => {
        setIsShowingNotifications(false);
    }

    const getUserDetails = () => {
        getAuthDetails()
            .then((user) => setUserDetails(user))
            .catch(() => {
                setUserDetails(null);
        });
    };
    const removeUserDetails = () => {
        setUserDetails(null);
        localStorage.removeItem('authAccessToken');
        localStorage.removeItem('authRefreshToken');
    };

    return (
        <UserContext.Provider value={{ userDetails, getUserDetails, removeUserDetails, isShowingNotifications, displayNotifications, hideNotifications }}>
            {children}  
        </UserContext.Provider>
    )
}