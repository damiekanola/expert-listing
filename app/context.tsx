
import { User } from "@/utils/types/general";
import { useState, createContext } from "react";
import { getUserDetail as getAuthDetails } from "./api/auth";

interface UserContextType {
    userDetails?: User | null;
    isShowingNotifications: boolean;
    isShowingSnagging: boolean;
    displayNotifications: () => void;
    hideNotifications: () => void;
    displaySnagging: () => void;
    hideSnagging: () => void;
    getUserDetails: () => void;
    removeUserDetails: () => void;
}

export const UserContext = createContext<UserContextType>({
    userDetails: null,
    getUserDetails: () => {},
    removeUserDetails: () => {},
    isShowingSnagging: false,
    isShowingNotifications: false,
    displayNotifications: () => {},
    hideNotifications: () => {},
    displaySnagging: () => {},
    hideSnagging: () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [userDetails, setUserDetails] = useState<User | undefined | null>(null);
    const [isShowingNotifications, setIsShowingNotifications] = useState(false);
    const [isShowingSnagging, setIsShowingSnagging] = useState(false);

    const displayNotifications = () => {
        setIsShowingNotifications(true);
    };
    const hideNotifications = () => {
        setIsShowingNotifications(false);
    };

    const displaySnagging = () => {
        setIsShowingSnagging(true);
    };
    const hideSnagging = () => {
        setIsShowingSnagging(false);
    };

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
        <UserContext.Provider value={{ userDetails, getUserDetails, removeUserDetails, isShowingNotifications, displayNotifications, hideNotifications, isShowingSnagging, displaySnagging, hideSnagging }}>
            {children}  
        </UserContext.Provider>
    )
}