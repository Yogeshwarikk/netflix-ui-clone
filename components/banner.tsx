"use client"

import { useState, useEffect, useCallback } from "react"
import { Play, Info, Volume2, VolumeX } from "lucide-react"
import { imageUrl, fetchMovieTrailer, hasApiKey, tmdbApi } from "@/lib/tmdb"
import type { TMDBResult } from "@/lib/tmdb"
import { sampleBannerMovie, DEMO_TRAILER_KEY } from "@/lib/sample-data"
import TrailerModal from "@/components/trailer-modal"

export default function Banner() {
  const [movie, setMovie] = useState<TMDBResult | null>(null)
  const [trailerKey, setTrailerKey] = useState<string | null>(null)
  const [showTrailer, setShowTrailer] = useState(false)
  const [muted, setMuted] = useState(true)
  const [heroImage, setHeroImage] = useState<string | null>(null)
  const isDemo = !hasApiKey()

  useEffect(() => {
    if (isDemo) {
      // Use sample data
      setMovie(sampleBannerMovie as unknown as TMDBResult)
      setHeroImage((sampleBannerMovie as Record<string, string>)._backdropUrl)
      return
    }

    async function fetchData() {
      try {
        const { data } = await tmdbApi.get("/discover/tv", {
          params: { with_networks: 213 },
        })
        if (data.results && data.results.length > 0) {
          const randomMovie =
            data.results[Math.floor(Math.random() * data.results.length)]
          setMovie(randomMovie)
          setHeroImage(imageUrl.backdrop(randomMovie.backdrop_path))
        }
      } catch {
        // Fall back to sample data
        setMovie(sampleBannerMovie as unknown as TMDBResult)
        setHeroImage((sampleBannerMovie as Record<string, string>)._backdropUrl)
      }
    }
    fetchData()
  }, [isDemo])

  const handlePlay = useCallback(async () => {
    if (!movie) return

    if (isDemo) {
      setTrailerKey(DEMO_TRAILER_KEY)
      setShowTrailer(true)
      return
    }

    const key = await fetchMovieTrailer(movie.id, movie.media_type || "tv")
    if (key) {
      setTrailerKey(key)
      setShowTrailer(true)
    }
  }, [movie, isDemo])

  if (!movie) {
    return (
      <header className="relative flex h-[70vh] items-end bg-netflix-black px-4 pb-20 md:h-[85vh] md:px-12">
        <div className="flex flex-col gap-4">
          <div className="h-10 w-80 animate-pulse rounded-sm bg-netflix-gray" />
          <div className="h-4 w-96 animate-pulse rounded-sm bg-netflix-gray" />
          <div className="h-4 w-72 animate-pulse rounded-sm bg-netflix-gray" />
        </div>
      </header>
    )
  }

  const title = movie.name || movie.title || movie.original_name || ""
  const description = movie.overview
    ? movie.overview.length > 200
      ? movie.overview.substring(0, 200) + "..."
      : movie.overview
    : ""

  return (
    <>
      <header
        className="relative flex h-[70vh] items-end bg-cover bg-center px-4 pb-20 md:h-[85vh] md:px-12"
        style={{
          backgroundImage: heroImage ? `url(${heroImage})` : undefined,
          backgroundColor: heroImage ? undefined : "#141414",
        }}
      >
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black/80 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex max-w-xl flex-col gap-4">
          <h1 className="text-3xl font-bold text-foreground drop-shadow-lg md:text-5xl lg:text-6xl text-balance">
            {title}
          </h1>

          {isDemo && (
            <span className="inline-flex w-fit items-center rounded-sm bg-netflix-red/90 px-2 py-0.5 text-xs font-medium text-primary-foreground">
              Demo Mode - Add TMDB API key for real data
            </span>
          )}

          {description && (
            <p className="text-sm leading-relaxed text-netflix-light drop-shadow-md md:text-base">
              {description}
            </p>
          )}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 rounded-sm bg-foreground px-6 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-80"
            >
              <Play className="h-5 w-5 fill-current" />
              Play
            </button>
            <button className="flex items-center gap-2 rounded-sm bg-muted/70 px-6 py-2 text-sm font-semibold text-foreground transition-opacity hover:opacity-80">
              <Info className="h-5 w-5" />
              More Info
            </button>
          </div>
        </div>

        {/* Mute toggle */}
        <button
          onClick={() => setMuted(!muted)}
          className="absolute bottom-20 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-netflix-light/50 text-foreground transition-colors hover:border-foreground md:right-12"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </header>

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
