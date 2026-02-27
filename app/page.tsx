import { requests } from "@/lib/tmdb"
import HomeContent from "@/components/home-content"

export default function Home() {
  return <HomeContent requests={requests} />
}
