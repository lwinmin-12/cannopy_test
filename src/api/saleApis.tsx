import axios from "axios";
import type { Sale } from "../types/sale";

export const getSaleDatas = async (): Promise<Sale[]> => {
  const { data } = await axios.get<Sale[]>("https://json-server-production-4a3f.up.railway.app/sales");
  return data;
};
