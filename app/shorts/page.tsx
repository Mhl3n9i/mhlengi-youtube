import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Play } from "lucide-react"

export default function ShortsPage() {
  const shorts = [
    { id: "1", thumbnail: "/vertical-video-1.jpg", title: "Amazing Dance Moves", views: "2.3M" },
    { id: "2", thumbnail: "/vertical-video-2.jpg", title: "Quick Recipe Hack", views: "1.8M" },
    { id: "3", thumbnail: "/vertical-video-3.jpg", title: "Funny Pet Moment", views: "3.1M" },
    { id: "4", thumbnail: "/vertical-video-4.jpg", title: "Tech Tip in 60s", views: "956K" },
    { id: "5", thumbnail: "/vertical-video-5.jpg", title: "Travel Destination", views: "1.2M" },
    { id: "6", thumbnail: "/vertical-video-6.jpg", title: "Workout Challenge", views: "2.7M" },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Shorts</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {shorts.map((short) => (
              <Card key={short.id} className="cursor-pointer hover:bg-accent group">
                <CardContent className="p-0">
                  <div className="relative aspect-[9/16] bg-muted rounded-lg overflow-hidden">
                    <img
                      src={short.thumbnail || "/placeholder.svg"}
                      alt={short.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-sm font-semibold line-clamp-2">{short.title}</p>
                      <p className="text-white/80 text-xs">{short.views} views</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
