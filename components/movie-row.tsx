"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import axios from "axios"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { imageUrl, fetchMovieTrailer, hasApiKey } from "@/lib/tmdb"
import type { TMDBResult } from "@/lib/tmdb"
import { DEMO_TRAILER_KEY } from "@/lib/sample-data"
import TrailerModal from "@/components/trailer-modal"

interface MovieRowProps {
  title: string
  fetchUrl: string
  isLargeRow?: boolean
  sampleMovies?: TMDBResult[]
}

export default function MovieRow({
  title,
  fetchUrl,
  isLargeRow = false,
  sampleMovies,
}: MovieRowProps) {
  const [movies, setMovies] = useState<TMDBResult[]>([])
  const [trailerKey, setTrailerKey] = useState<string | null>(null)
  const [showTrailer, setShowTrailer] = useState(false)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)
  const rowRef = useRef<HTMLDivElement>(null)
  const isDemo = !hasApiKey()

  useEffect(() => {
    if (isDemo && sampleMovies) {
      setMovies(sampleMovies)
      return
    }

    async function fetchData() {
      try {
        const { data } = await axios.get(fetchUrl)
        if (data.results) {
          setMovies(data.results)
        }
      } catch {
        // Fall back to sample movies if available
        if (sampleMovies) {
          setMovies(sampleMovies)
        }
      }
    }
    fetchData()
  }, [fetchUrl, isDemo, sampleMovies])

  const updateArrows = useCallback(() => {
    if (!rowRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = rowRef.current
    setShowLeftArrow(scrollLeft > 20)
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 20)
  }, [])

  useEffect(() => {
    const el = rowRef.current
    if (!el) return
    el.addEventListener("scroll", updateArrows)
    updateArrows()
    return () => el.removeEventListener("scroll", updateArrows)
  }, [movies, updateArrows])

  const scroll = useCallback((direction: "left" | "right") => {
    if (!rowRef.current) return
    const scrollAmount = rowRef.current.clientWidth * 0.8
    rowRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }, [])

  const handleMovieClick = useCallback(
    async (movie: TMDBResult) => {
      if (isDemo) {
        setTrailerKey(DEMO_TRAILER_KEY)
        setShowTrailer(true)
        return
      }

      const mediaType =
        movie.media_type || (movie.first_air_date ? "tv" : "movie")
      const key = await fetchMovieTrailer(movie.id, mediaType)
      if (key) {
        setTrailerKey(key)
        setShowTrailer(true)
      }
    },
    [isDemo]
  )

  if (movies.length === 0) return null

  return (
    <>
      <section className="px-4 py-4 md:px-12">
        <h2 className="mb-2 text-lg font-semibold text-foreground md:text-xl">
          {title}
        </h2>

        {/* Scrollable row with navigation arrows */}
        <div className="group relative">
          {/* Left arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-0 z-20 flex h-full w-10 items-center justify-center bg-netflix-black/60 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`Scroll ${title} left`}
            >
              <ChevronLeft className="h-8 w-8 text-foreground" />
            </button>
          )}

          {/* Movie posters */}
          <div
            ref={rowRef}
            className="hide-scrollbar flex gap-2 overflow-x-scroll scroll-smooth"
          >
            {movies.map((movie) => {
              // Support both real TMDB images and demo placeholder images
              const demoMovie = movie as Record<string, unknown>
              let img: string | null = null

              if (demoMovie._posterUrl || demoMovie._backdropUrl) {
                img = isLargeRow
                  ? (demoMovie._posterUrl as string)
                  : (demoMovie._backdropUrl as string) || (demoMovie._posterUrl as string)
              } else {
                img = isLargeRow
                  ? imageUrl.poster(movie.poster_path)
                  : imageUrl.posterSmall(
                      movie.backdrop_path || movie.poster_path
                    )
              }

              if (!img) return null

              const movieTitle =
                movie.title ||
                movie.name ||
                movie.original_title ||
                "Untitled"

              return (
                <button
                  key={movie.id}
                  onClick={() => handleMovieClick(movie)}
                  className={`group/card relative flex-shrink-0 overflow-hidden rounded-sm transition-transform duration-300 hover:z-10 hover:scale-110 focus-visible:ring-2 focus-visible:ring-netflix-red ${
                    isLargeRow
                      ? "h-64 w-44 md:h-80 md:w-52"
                      : "h-32 w-56 md:h-40 md:w-64"
                  }`}
                  aria-label={`Play trailer for ${movieTitle}`}
                >
                  <img
                    src={img}
                    alt={movieTitle}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    crossOrigin="anonymous"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-netflix-black/80 via-transparent to-transparent opacity-0 transition-opacity group-hover/card:opacity-100">
                    <span className="p-2 text-xs font-medium text-foreground">
                      {movieTitle}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-0 z-20 flex h-full w-10 items-center justify-center bg-netflix-black/60 opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`Scroll ${title} right`}
            >
              <ChevronRight className="h-8 w-8 text-foreground" />
            </button>
          )}
        </div>
      </section>

      {/* Trailer Modal */}
      {showTrailer && trailerKey && (
        <TrailerModal
          videoKey={trailerKey}
          onClose={() => setShowTrailer(false)}
        />
      )}
    </>
  )
}
