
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

export interface User {
    id: number;
    deleted_at: string | null;
    created_at: string | null;
    updated_at: string | null;
    first_name?: string;
    last_name?: string;
    email?: string;
    industry?: string;
    whatsapp_no?: string | null;
    country_code?: string | null;
    name?: string;
    company_email?: string;
    website?: string;
    years_in_business?: string;
    location?: string;
    alternate_phone_number?: string;
    registration_number?: string;
    profile_photo?: string;
    logo?: string;
    cac_document?: string;
    personal_id?: string;
    is_email_verified: boolean;
    is_phone_number_verified: boolean;
    user: string;
};