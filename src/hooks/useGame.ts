import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import { Games } from "../Entities/Games";


const apiClient = new ApiClient<Games>("/games");

const useGame = (slug: string) =>
  useQuery({
    queryKey: ["game", slug],
    queryFn: () => apiClient.get(slug),
  });

export default useGame;
