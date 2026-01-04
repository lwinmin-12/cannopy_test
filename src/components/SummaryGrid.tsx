import { Row, Col } from "antd";
import SummaryCard from "./SummaryCard";
import type { Sale } from "../types/sale";
import { groupBy, sumMetrics } from "../utils/aggregation";

interface Props {
  data: Sale[];
  country: string | null;
  city: string | null;
}

export default function SummaryGrid({ data, country, city }: Props) {
  if (!country) return null;

  const countryData = data.filter((ea) => ea.countryCode === country);

  if (!city) {
    const cityGroups = groupBy(countryData, "cityCode");

    return (
      <Row gutter={16}>
        <Col span={6}>
          <SummaryCard title="ALL" data={sumMetrics(countryData)} />
        </Col>

        {Object.entries(cityGroups).map(([cityCode, arr]) => {
          return (
            <Col span={6} key={cityCode}>
              <SummaryCard
                title={`${cityCode} Summary`}
                data={sumMetrics(arr)}
              />
            </Col>
          );
        })}
      </Row>
    );
  }

  const cityData = countryData.filter((ea) => ea.cityCode === city);

  const directionGroups = groupBy(cityData, "cardinalDirectionsName");

  return (
    <Row gutter={16}>
      <Col span={6}>
        <SummaryCard title="ALL" data={sumMetrics(cityData)} />
      </Col>

      {Object.keys(directionGroups).map((dir) => (
        <Col span={6} key={dir}>
          <SummaryCard
            title={`${dir} Summary`}
            data={sumMetrics(directionGroups[dir] || [])}
          />
        </Col>
      ))}
    </Row>
  );
}
