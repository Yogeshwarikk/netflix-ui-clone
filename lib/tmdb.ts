// TMDB API configuration
// Get your free API key at: https://www.themoviedb.org/settings/api

import axios from "axios"

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || ""
const BASE_URL = "https://api.themoviedb.org/3"

// Axios instance configured with TMDB base URL
export const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
})

export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p"

// Image size helpers
export const imageUrl = {
  poster: (path: string | null) =>
    path ? `${TMDB_IMAGE_BASE}/w500${path}` : null,
  backdrop: (path: string | null) =>
    path ? `${TMDB_IMAGE_BASE}/original${path}` : null,
  posterSmall: (path: string | null) =>
    path ? `${TMDB_IMAGE_BASE}/w342${path}` : null,
}

// Movie/TV category endpoints
export const requests = {
  fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
  fetchNetflixOriginals: `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`,
}

// Fetch movie videos (trailers) using Axios
export async function fetchMovieTrailer(
  movieId: number,
  mediaType: string = "movie"
): Promise<string | null> {
  try {
    const type = mediaType === "tv" ? "tv" : "movie"
    const { data } = await tmdbApi.get(`/${type}/${movieId}/videos`)

    if (!data.results) return null

    // Prefer official trailers, then teasers, then any video
    const trailer =
      data.results.find(
        (v: { type: string; site: string }) =>
          v.type === "Trailer" && v.site === "YouTube"
      ) ||
      data.results.find(
        (v: { type: string; site: string }) =>
          v.type === "Teaser" && v.site === "YouTube"
      ) ||
      data.results.find(
        (v: { site: string }) => v.site === "YouTube"
      )

    return trailer?.key || null
  } catch {
    return null
  }
}

// Type definition for movie/TV results
export interface TMDBResult {
  id: number
  title?: string
  name?: string
  original_title?: string
  original_name?: string
  overview?: string
  poster_path: string | null
  backdrop_path: string | null
  media_type?: string
  vote_average?: number
  release_date?: string
  first_air_date?: string
  genre_ids?: number[]
}

export function hasApiKey(): boolean {
  return !!API_KEY
}
