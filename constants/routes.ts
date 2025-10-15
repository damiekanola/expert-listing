export const BaseURL_ONE = process.env.NEXT_PUBLIC_ENV === "dev" ?
    "https://expertlisting-a5870bda380c.herokuapp.com/api/v1" :
    "https://staging.expertlisting.ng/api/v1"
export const BaseURL = process.env.NEXT_PUBLIC_ENV === "dev" ?
    "https://expertlisting-a5870bda380c.herokuapp.com/" :
    "https://staging.expertlisting.ng/api/v1";
export const BaseURL_TWO = "https://dev.matadortrust.com/v2";
export const defaultCurrency = "NGN"