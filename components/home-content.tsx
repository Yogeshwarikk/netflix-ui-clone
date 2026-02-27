"use client"

import Navbar from "@/components/navbar"
import Banner from "@/components/banner"
import MovieRow from "@/components/movie-row"
import Footer from "@/components/footer"
import { sampleData } from "@/lib/sample-data"
import type { TMDBResult } from "@/lib/tmdb"

interface HomeContentProps {
  requests: {
    fetchTrending: string
    fetchTopRated: string
    fetchActionMovies: string
    fetchComedyMovies: string
    fetchHorrorMovies: string
    fetchRomanceMovies: string
    fetchDocumentaries: string
    fetchNetflixOriginals: string
  }
}

export default function HomeContent({ requests }: HomeContentProps) {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <Banner />

      {/* Movie Rows - stacked with negative margin to overlap banner gradient */}
      <div className="-mt-16 relative z-10 flex flex-col gap-2 pb-10">
        <MovieRow
          title="NEXTFLIX Originals"
          fetchUrl={requests.fetchNetflixOriginals}
          isLargeRow
          sampleMovies={sampleData.originals as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Trending Now"
          fetchUrl={requests.fetchTrending}
          sampleMovies={sampleData.trending as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Top Rated"
          fetchUrl={requests.fetchTopRated}
          sampleMovies={sampleData.topRated as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Action Movies"
          fetchUrl={requests.fetchActionMovies}
          sampleMovies={sampleData.action as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Comedy Movies"
          fetchUrl={requests.fetchComedyMovies}
          sampleMovies={sampleData.comedy as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Horror Movies"
          fetchUrl={requests.fetchHorrorMovies}
          sampleMovies={sampleData.horror as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Romance Movies"
          fetchUrl={requests.fetchRomanceMovies}
          sampleMovies={sampleData.romance as unknown as TMDBResult[]}
        />
        <MovieRow
          title="Documentaries"
          fetchUrl={requests.fetchDocumentaries}
          sampleMovies={sampleData.documentaries as unknown as TMDBResult[]}
        />
      </div>

      <Footer />
    </main>
  )
}
