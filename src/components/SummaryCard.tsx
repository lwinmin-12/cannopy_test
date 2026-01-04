import { Card } from "antd";
import type { SummaryMetrics } from "../types/sale";

interface CardTypes {
  title: string;
  data: SummaryMetrics;
}

export default function SummaryCard({ title, data }: CardTypes) {
  return (
    <Card title={title} style={{ marginBottom: "20px" }}>
      <p>Gross: {data.gross}</p>
      <p>Discount: {data.discount}</p>
      <p>Tax: {data.tax}</p>
      <p>Net: {data.net}</p>
    </Card>
  );
}
