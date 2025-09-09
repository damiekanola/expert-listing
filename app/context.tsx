import { PropertyOccupationType } from "@/utils/types/property";
import { createContext, useState } from "react";


export const customerContext = createContext<{
    type: PropertyOccupationType;
    changeCustomerType: (value: PropertyOccupationType) => void;
}>({
    type: "buy",
    changeCustomerType: (value: string) => null
});

export function CustomerContextProvider ({ children }: { children: React.ReactNode }) {
    const [customerType, setCustomerType] = useState<PropertyOccupationType>("buy");
    const changeCustomerType = (value: PropertyOccupationType) => {
        setCustomerType(value);
    };

    return (
        <customerContext.Provider value={{ type: customerType, changeCustomerType }}>
            {children}
        </customerContext.Provider>
    )
}