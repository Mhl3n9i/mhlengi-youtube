import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoGrid } from "@/components/video-grid"
import { videoDatabase } from "@/lib/video-database"

export default function TrendingPage() {
  // Sort by views (parse the view count and sort)
  const trendingVideos = [...videoDatabase].sort((a, b) => {
    const aViews = Number.parseFloat(a.views.replace(/[KM]/g, (m) => (m === "K" ? "e3" : "e6")))
    const bViews = Number.parseFloat(b.views.replace(/[KM]/g, (m) => (m === "K" ? "e3" : "e6")))
    return bViews - aViews
  })

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Trending</h1>
          <VideoGrid videos={trendingVideos} />
        </div>
      </main>
    </div>
  )
}
