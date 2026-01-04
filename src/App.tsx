import { useState } from "react";
import { Spin, Alert, Empty } from "antd";
import Filters from "./components/Filters";
import SummaryGrid from "./components/SummaryGrid";
import { useSalesSummary } from "./hooks/useSalesSummary";
import { groupBy } from "./utils/aggregation";

export default function App() {
  const { data, isLoading, error } = useSalesSummary();
  const [country, setCountry] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);

  if (isLoading) return <Spin />;
  if (error) return <Alert type="error" message="Failed to load data" />;

  const countryGroups = groupBy(data || [], "countryCode");
  const cities = country
    ? Object.keys(groupBy(countryGroups[country] || [], "cityCode"))
    : [];

  return (
    <>
      <Filters
        country={country}
        city={city}
        setCountry={setCountry}
        setCity={setCity}
        countries={Object.keys(countryGroups)}
        cities={cities}
      />
      <div style={{ padding: "0 20px" }}>
        {data && country ? (
          <SummaryGrid data={data} country={country} city={city} />
        ) : (
          <Empty />
        )}
      </div>
    </>
  );
}
