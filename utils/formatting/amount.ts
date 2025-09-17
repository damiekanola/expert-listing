import { cleanNumberString } from "./number";

export interface FormatCurrencyProps {
  amount: number | string | null | undefined;
  denominator?: number;
  currency?: string;
  showDecimals?: boolean;
}

export const formatToCurrency = ({
  amount,
  denominator = 1,
  currency = `NGN`,
  showDecimals = false,
}: FormatCurrencyProps): string => {
  if (typeof window === 'undefined') return '-';
  const defaultCurrency: string | undefined = currency;

  const locale: string = defaultCurrency === 'USD' ? 'en-US' : 'en-NG';

  try {
    const [cleanedAmount, suffix] = cleanNumberString(amount?.toString() || '0');
    const dividedAmount = cleanedAmount/denominator;

    if (isNaN(dividedAmount)) throw new Error('Invalid amount');

    const formattedString: string = dividedAmount.toLocaleString(locale, {
      style: 'currency',
      currency: defaultCurrency ?? 'NGN',
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0,
    });

    if (formattedString.includes('NaN')) {
      throw new Error('Formatted as NaN');
    }
    return formattedString + suffix;
  } catch (error) {
    console.error(error);
    return '-';
  }
};

const ONE_THOUSAND = 1000;
const ONE_MILLION = 1_000_000;
const ONE_BILLION = 1_000_000_000;
const ONE_TRILLION = 1_000_000_000_000;

export function shortenPrice(value: number) {
    if (value < ONE_THOUSAND) return value;
    else if (value >= ONE_THOUSAND && value < ONE_MILLION) return `${divideFloat(value, ONE_THOUSAND)}k`;
    else if (value >= ONE_MILLION && value < ONE_BILLION) return `${divideFloat(value, ONE_MILLION)}M`;
    else if (value >= ONE_BILLION && value < ONE_TRILLION) return `${divideFloat(value, ONE_BILLION)}B`;
    else if (value >= ONE_TRILLION) return `${divideFloat(value, ONE_TRILLION)}T`;
    else return ''
};

function divideFloat(numerator: number, denominator: number, decimals = 1) {
    return Math.min(999.9, parseFloat((numerator/denominator).toFixed(decimals)));
};


export function formatPricesFilter(price: { min: number; max: number; }) {

    return {
        minValue: price.min.toLocaleString().replace(/^0/, ''),
        maxValue: price.max.toLocaleString().replace(/^0/, '')
    }
}