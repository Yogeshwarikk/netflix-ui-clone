// Sample movie data used when TMDB API key is not configured
// This lets the app display a full Netflix-style UI as a demo

export interface SampleMovie {
  id: number
  title: string
  name?: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  media_type?: string
  vote_average: number
  release_date?: string
  first_air_date?: string
  genre_ids: number[]
}

// High-quality placeholder images using picsum.photos with fixed seeds
const placeholders = {
  backdrops: [
    "https://picsum.photos/seed/nf-bd1/1280/720",
    "https://picsum.photos/seed/nf-bd2/1280/720",
    "https://picsum.photos/seed/nf-bd3/1280/720",
    "https://picsum.photos/seed/nf-bd4/1280/720",
    "https://picsum.photos/seed/nf-bd5/1280/720",
    "https://picsum.photos/seed/nf-bd6/1280/720",
    "https://picsum.photos/seed/nf-bd7/1280/720",
    "https://picsum.photos/seed/nf-bd8/1280/720",
    "https://picsum.photos/seed/nf-bd9/1280/720",
    "https://picsum.photos/seed/nf-bd10/1280/720",
  ],
  posters: [
    "https://picsum.photos/seed/nf-ps1/342/513",
    "https://picsum.photos/seed/nf-ps2/342/513",
    "https://picsum.photos/seed/nf-ps3/342/513",
    "https://picsum.photos/seed/nf-ps4/342/513",
    "https://picsum.photos/seed/nf-ps5/342/513",
    "https://picsum.photos/seed/nf-ps6/342/513",
    "https://picsum.photos/seed/nf-ps7/342/513",
    "https://picsum.photos/seed/nf-ps8/342/513",
    "https://picsum.photos/seed/nf-ps9/342/513",
    "https://picsum.photos/seed/nf-ps10/342/513",
    "https://picsum.photos/seed/nf-ps11/342/513",
    "https://picsum.photos/seed/nf-ps12/342/513",
  ],
}

function createSampleMovies(
  category: string,
  count: number,
  startId: number
): SampleMovie[] {
  const titles: Record<string, string[]> = {
    originals: [
      "Stranger Things", "The Witcher", "Squid Game", "Wednesday",
      "Bridgerton", "Ozark", "The Crown", "Dark", "Money Heist",
      "Narcos", "Black Mirror", "Peaky Blinders",
    ],
    trending: [
      "Oppenheimer", "Barbie", "Killers of the Flower Moon", "Poor Things",
      "The Holdovers", "Maestro", "Past Lives", "Anatomy of a Fall",
      "The Zone of Interest", "American Fiction",
    ],
    topRated: [
      "The Shawshank Redemption", "The Godfather", "The Dark Knight",
      "12 Angry Men", "Schindler's List", "Pulp Fiction",
      "The Lord of the Rings", "Forrest Gump", "Fight Club", "Inception",
    ],
    action: [
      "John Wick 4", "Mission: Impossible", "Fast X", "Extraction 2",
      "The Equalizer 3", "Rebel Moon", "Expendables 4",
      "Heart of Stone", "Lift", "The Beekeeper",
    ],
    comedy: [
      "Barbie", "No Hard Feelings", "Joy Ride", "Theater Camp",
      "You People", "Glass Onion", "The Menu", "Bottoms",
      "Murder Mystery 2", "Family Switch",
    ],
    horror: [
      "Talk to Me", "The Nun II", "Saw X", "Insidious: The Red Door",
      "The Exorcist: Believer", "Five Nights at Freddy's",
      "A Haunting in Venice", "Cobweb", "The Last Voyage of the Demeter",
      "No One Will Save You",
    ],
    romance: [
      "Anyone But You", "Purple Hearts", "The Notebook",
      "To All the Boys", "Set It Up", "Always Be My Maybe",
      "The Kissing Booth", "Love Hard", "Your Place or Mine",
      "A Perfect Pairing",
    ],
    documentaries: [
      "Our Planet", "The Social Dilemma", "Making a Murderer",
      "Tiger King", "My Octopus Teacher", "Don't Look Up",
      "The Tinder Swindler", "Abstract", "Chef's Table",
      "Wild Wild Country",
    ],
  }

  const descriptions: Record<string, string> = {
    originals: "A captivating original series with stunning performances and gripping storylines that keep you on the edge of your seat.",
    trending: "One of the most talked-about films this year, featuring extraordinary cinematography and powerful storytelling.",
    topRated: "A timeless masterpiece that has earned its place among the greatest films ever made.",
    action: "An adrenaline-fueled ride packed with explosive set pieces, incredible stunts, and non-stop thrills.",
    comedy: "A hilarious and heartwarming film that will have you laughing from start to finish.",
    horror: "A terrifying journey into darkness that will haunt your dreams long after the credits roll.",
    romance: "A beautiful love story that captures the magic of connection and the warmth of human emotion.",
    documentaries: "A thought-provoking exploration that reveals fascinating truths about our world.",
  }

  const movieList = titles[category] || titles.trending

  return Array.from({ length: Math.min(count, movieList.length) }, (_, i) => ({
    id: startId + i,
    title: movieList[i],
    name: category === "originals" ? movieList[i] : undefined,
    overview: descriptions[category] || descriptions.trending,
    poster_path: null,
    backdrop_path: null,
    media_type: category === "originals" ? "tv" : "movie",
    vote_average: 7 + Math.random() * 2.5,
    release_date: category !== "originals" ? "2024-01-01" : undefined,
    first_air_date: category === "originals" ? "2024-01-01" : undefined,
    genre_ids: [],
    // Custom URLs for demo mode
    _posterUrl: placeholders.posters[i % placeholders.posters.length],
    _backdropUrl: placeholders.backdrops[i % placeholders.backdrops.length],
  }))
}

export const sampleData = {
  originals: createSampleMovies("originals", 12, 1000),
  trending: createSampleMovies("trending", 10, 2000),
  topRated: createSampleMovies("topRated", 10, 3000),
  action: createSampleMovies("action", 10, 4000),
  comedy: createSampleMovies("comedy", 10, 5000),
  horror: createSampleMovies("horror", 10, 6000),
  romance: createSampleMovies("romance", 10, 7000),
  documentaries: createSampleMovies("documentaries", 10, 8000),
}

// The banner movie for demo mode
export const sampleBannerMovie = {
  id: 9999,
  title: "Stranger Things",
  name: "Stranger Things",
  overview:
    "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one very strange little girl. A gripping sci-fi horror series that became a global phenomenon.",
  poster_path: null,
  backdrop_path: null,
  media_type: "tv",
  vote_average: 8.7,
  first_air_date: "2016-07-15",
  genre_ids: [18, 9648, 10765],
  _backdropUrl: "https://picsum.photos/seed/nf-hero/1920/1080",
}

// Demo trailer key (Big Buck Bunny on YouTube as a placeholder)
export const DEMO_TRAILER_KEY = "aqz-KE-bpKQ"
