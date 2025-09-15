



export function formatObjectEntriesToQuery([key, value]: [key: string, value?: string | number | string[]]) {
    if (Array.isArray(value)) {
        return value
        .filter((val) => Boolean(val))
        .map((val) => `${key}=${val}`)
        .join("&");
    } else {
        return `${key}=${value}`;
    }
};