import { useQuery } from "@tanstack/react-query";
// import useData from "./useData";
// import apiClient from "../services/api-client";
import ApiClient from "../services/api-client";
// import { FetchResponse } from "../services/api-client";

import Platforms from "../data/Platforms";
import { Platform } from "../Entities/Platform";

const apiClient = new ApiClient<Platform>("/platforms/lists/parents");
// const usePlatforms = () => useData<Platfoms>("/platforms/lists/parents");
const usePlatforms = () =>
  useQuery({
    queryKey: ["platforms"],
    queryFn: apiClient.getAll,
    staleTime: 10 * 60 * 1000,
    initialData: { count: Platforms.length, results: Platforms },
  });

export default usePlatforms;
