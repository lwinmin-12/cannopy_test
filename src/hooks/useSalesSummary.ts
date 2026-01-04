import { useQuery } from "@tanstack/react-query";
import { getSaleDatas } from "../api/saleApis";
import type { Sale } from "../types/sale";

export const useSalesSummary = () => {
  return useQuery<Sale[], Error>({
    queryKey: ["sales"],
    queryFn: getSaleDatas,
  });
};
