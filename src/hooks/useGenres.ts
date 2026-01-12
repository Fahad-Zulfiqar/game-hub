// import { useEffect, useState } from "react";
// import apiClient from "../services/api-client";
// import { CanceledError } from "axios";
// import useData from "./useData";
import { useQuery } from "@tanstack/react-query";
import { Genre } from "../Entities/Genres";
import Genres from "../data/Genres";
// import { FetchResponse } from "../services/api-client";
import ApiClient from "../services/api-client";

const apiClient = new ApiClient<Genre>("/genres");

// interface FetchGenres {
//   count: number;
//   results: Genres[];
// }

// const useGenres = () => ({ data: Genres, isLoading: false, erros: null });
const useGenres = () => {
  return useQuery({
    queryKey: ["genres"],
    queryFn: apiClient.getAll,
    staleTime: 10 * 60 * 1000,
    initialData: { count: Genres.length, results: Genres },
  });
};

// useData<Genres>("/genres");
// {
//   const [genres, setGenres] = useState<Genres[]>([]);
//   const [erros, setErrors] = useState("");
//   const [isLoading, setLoading] = useState(false);

//   useEffect(() => {
//     const controller = new AbortController();
//     setLoading(true);
//     apiClient
//       .get<FetchGenres>("/genres", { signal: controller.signal })
//       .then((res) => {
//         setGenres(res.data.results);
//         setLoading(false);
//       })
//       .catch((err) => {
//         if (err instanceof CanceledError) return;
//         setErrors(err.message);
//         setLoading(false);
//       });

//     return () => controller.abort();
//   }, []);

//   return { genres, erros, isLoading };
// };

export default useGenres;
