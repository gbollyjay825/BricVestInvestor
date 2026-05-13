export const fmt = {
  ngn: (n: number) => '₦' + Math.round(n).toLocaleString('en-NG'),
  ngnShort: (n: number) => {
    if (n >= 1e9) return '₦' + (n / 1e9).toFixed(2).replace(/\.?0+$/, '') + 'B';
    if (n >= 1e6) return '₦' + (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
    if (n >= 1e3) return '₦' + (n / 1e3).toFixed(0) + 'K';
    return '₦' + n;
  },
  usd: (n: number) =>
    '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 }),
  gbp: (n: number) =>
    '£' + n.toLocaleString('en-GB', { maximumFractionDigits: 0 }),
  pct: (n: number, signed = false) =>
    (signed && n > 0 ? '+' : '') + n.toFixed(1) + '%',
  pctInt: (n: number) => Math.round(n) + '%',
};
