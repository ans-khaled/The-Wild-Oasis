import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";

export default function useCabins() {
  const { isLoading, data: cabins } = useQuery({
    queryFn: getCabins,
    queryKey: ["cabins"],
  });

  return { isLoading, cabins };
}
