export interface Sale {
  countryCode: "MM";
  countryName: string;

  cityCode: "MDY" | "YGN" | "NPT";
  cityName: string;

  cardinalDirectionsCode: "E" | "S" | "N" | "W";
  cardinalDirectionsName: "East" | "South" | "North" | "West";

  customerCode: string;
  customerName: string;

  totalGrossAmount: number;
  totalDiscountAmount: number;
  totalTaxAmount: number;
  totalNetAmount: number;
}

export interface SummaryMetrics {
  gross: number;
  discount: number;
  tax: number;
  net: number;
}
