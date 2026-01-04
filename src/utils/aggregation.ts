import type { Sale, SummaryMetrics } from "../types/sale";

export const sumMetrics = (rows: Sale[]): SummaryMetrics => {
  return rows.reduce(
    (acc, cur) => {
      acc.gross += cur.totalGrossAmount;
      acc.discount += cur.totalDiscountAmount;
      acc.tax += cur.totalTaxAmount;
      acc.net += cur.totalNetAmount;
      return acc;
    },
    { gross: 0, discount: 0, tax: 0, net: 0 }
  );
};

export const groupBy = <Sale, K extends keyof Sale>(
  data: Sale[],
  key: K
): Record<string, Sale[]> => {
  return data.reduce((acc, cur) => {
    const groupKey = String(cur[key]);
    acc[groupKey] = acc[groupKey] || [];
    acc[groupKey].push(cur);
    return acc;
  }, {} as Record<string, Sale[]>);
};
