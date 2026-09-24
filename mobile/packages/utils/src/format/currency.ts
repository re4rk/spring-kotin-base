export type FormatCurrencyOptions = {
  locale?: string;
  currency?: string;
  maximumFractionDigits?: number;
};

/** 원화 등 통화 표시 (기본 KRW · ko-KR) */
export function formatCurrency(
  amount: number,
  options: FormatCurrencyOptions = {},
): string {
  const {
    locale = 'ko-KR',
    currency = 'KRW',
    maximumFractionDigits = currency === 'KRW' ? 0 : 2,
  } = options;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits,
  }).format(amount);
}

export function formatNumber(
  value: number,
  locale = 'ko-KR',
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}
