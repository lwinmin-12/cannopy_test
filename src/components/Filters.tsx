import { Col, Row, Select, Space } from "antd";

interface Props {
  country: string | null;
  city: string | null;
  setCountry: (v: string | null) => void;
  setCity: (v: string | null) => void;
  countries: string[];
  cities: string[];
}

export default function Filters({ country, city, setCountry, setCity, countries, cities }: Props) {
  return (
    <Row>
      <Col
        span={24}
        style={{
          backgroundColor: "#001529",
          display: "flex",
          justifyContent: "center",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <Space>
          <Select
            placeholder="Select Country"
            value={country}
            onChange={(v) => {
              setCountry(v);
              setCity(null);
            }}
            style={{ width: 300 }}
            size="large"
          >
            {countries.map((countryCode) => (
              <Select.Option key={countryCode} value={countryCode}>
                {countryCode}
              </Select.Option>
            ))}
          </Select>

          <Select
            placeholder="Select City"
            value={city}
            allowClear
            onChange={setCity}
            style={{ width: 300 }}
            size="large"

          >
            {cities.map((cityCode) => (
              <Select.Option key={cityCode} value={cityCode}>
                {cityCode}
              </Select.Option>
            ))}
          </Select>
        </Space>
      </Col>
    </Row>
  );
}
