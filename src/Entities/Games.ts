import { Genre } from "./Genres";
import { Platform } from "./Platform";
import { Publisher } from "./Publishers";

// import { Genres } from "./useGenres";
export interface Games {
  id: number;
  name: string;
  slug: string;
  genres: Genre[];
  publishers: Publisher[];
  description_raw: string;
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number;
  rating_top: number;
}
