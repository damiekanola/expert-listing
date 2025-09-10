import { PropertyOccupationType } from "@/utils/types/property";
import { createContext, useState } from "react";


export const CustomerContext = createContext<{
    type: PropertyOccupationType;
    changeCustomerType: (value: PropertyOccupationType) => void;
}>({
    type: "buy",
    changeCustomerType: () => null
});

export function CustomerContextProvider ({ children }: { children: React.ReactNode }) {
    const [customerType, setCustomerType] = useState<PropertyOccupationType>("buy");
    const changeCustomerType = (value: PropertyOccupationType) => {
        setCustomerType(value);
    };

    return (
        <CustomerContext.Provider value={{ type: customerType, changeCustomerType }}>
            {children}
        </CustomerContext.Provider>
    )
}