import { useQuery } from "@tanstack/react-query";
import { getGuests } from "../../services/apiGuests";

export default function useGuests() {
  const { isLoading, data: guests } = useQuery({
    queryFn: getGuests,
    queryKey: ["guests"],
  });

  return { isLoading, guests };
}
