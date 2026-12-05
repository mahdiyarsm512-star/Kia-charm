const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Format a number in Persian (۰۱۲۳۴۵۶۷۸۹) or Latin digits with thousands separators. */
export function formatNumber(value: number, lang: 'fa' | 'en'): string {
  const formatted = value.toLocaleString('en-US');
  if (lang === 'fa') {
    return formatted.replace(/\d/g, (d) => faDigits[Number(d)]).replace(/,/g, '٬');
  }
  return formatted;
}

export function formatToman(value: number, lang: 'fa' | 'en'): string {
  return `${formatNumber(value, lang)} ${
    lang === 'fa' ? 'تومان' : 'Toman'
  }`;
}
