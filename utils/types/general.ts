import { string } from "yup";

export interface MobileFilterProps {
    id?: string;
    isShowingAllFilters: boolean;
    displayAllFilters: () => void;
    hideAllFilters: () => void;
    submitFilters: () => void;
};

export interface MobileFilterPropsWithLocation extends MobileFilterProps {
    inputValue: string;
    error: string;
    results: {place_id: string; description: string}[];
    isSugOpen: boolean;
    handleInputChange: (event: React.ChangeEvent<HTMLInputElement>, callback?: () => void) => void;
    removeLocation: () => void;
    handleSuggestionClick: (place: { place_id: string; description: string }, callback?: () => void) => void;
}

export interface MobileAllFilterProps extends MobileFilterProps {
    price: { min: number; max: number; };
    bedrooms: { min?: number; max?: number };
    bathrooms: { min?: number; max?: number };
    propertyType: string[];
    listingType: string[];
    transactionType: string;
    selectPrice: (min: number, max: number) => void;
    selectBedrooms: (min?: number, max?: number) => void;
    selectBathrooms: (min?: number, max?: number) => void;
    selectPropertyTypes: (value: string[]) => void;
    selectListingType: (value: string[]) => void;
    selectTransactionType: (value: string) => void;
};

export interface Filters {
    transactionType?: string;
    location?: string;
    coordinates?: { lng: number; lat: number }|null;
    prices?: { min: number; max: number; };
    bedrooms?: { min?: number|string; max?: number|string };
    bathrooms?: { min?: number|string; max?: number|string };
    listingTypes?: string[];
    propertyTypes?: string[];
};



export interface AuthScreensProps {
    screen: string;
    selectScreen: (scrn: string) => () => void;
    handleGlobalScreen: (scrn: string) => () => void;
};

export interface AuthScreenModalProps {
    isEdittingProfessionalDetails?: boolean;
    isOpen: boolean;
    onClose: () => void;
    resetProfile?: () => void;
    handleGlobalScreen: (screen: string) => () => void;
    globalScreen: string;
}

export interface User {
    id: string;
    email: string;
    display_name: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    is_email_verified: string;
    is_phone_verified: string;
    two_factor_enabled: string;
    profile_image: string;
    date_of_birth: string;
    created_at: string;
    updated_at: string;
    user_type: string;  
}