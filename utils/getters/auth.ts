
export function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem("authAccessToken") || ""}`
    };
};

export function getAuthVariable (key: string, variableType = "string") {
    try {
        const localStorageValue = localStorage.getItem(key);
        localStorage.removeItem(key);
        if (!localStorageValue) {
            throw new Error("No value found in localStorage");
        }
        else if (variableType !== "string" && variableType !== "number") {
            const parsedValue = JSON.parse(localStorageValue);
            return parsedValue;
        }
        else {
            return localStorageValue;
        }
    } catch (error) {
        const errorMessage = (error as Error).message;

        if (errorMessage !== "No value found in localStorage") {
            console.error(`Error retrieving or parsing localStorage item with key "${key}":`, (error as Error).message);
        }

        return variableType === "object" ?
            {} :
            variableType === "array" ?
                [] : 
                variableType === "number" ?
                    0 :
                    variableType === "boolean" ?
                        false :
                        "";
    }
}