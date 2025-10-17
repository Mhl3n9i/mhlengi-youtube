"use client"
import { MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface SuggestedVideosProps {
  currentVideoId: string
}

export function SuggestedVideos({ currentVideoId }: SuggestedVideosProps) {
  const router = useRouter()

  const suggestedVideos = [
    {
      id: "2",
      thumbnail: "/gaming-stream-colorful.jpg",
      title: "Epic Gaming Moments - Best Highlights 2025",
      channel: "Gaming Pro",
      channelAvatar: "/gamer-avatar.png",
      views: "850K views",
      timestamp: "1 day ago",
    },
    {
      id: "3",
      thumbnail: "/cooking-recipe-food.png",
      title: "Easy 15-Minute Dinner Recipes",
      channel: "Tasty Kitchen",
      channelAvatar: "/chef-avatar.png",
      views: "2.1M views",
      timestamp: "3 days ago",
    },
    {
      id: "4",
      thumbnail: "/travel-vlog-mountains.jpg",
      title: "Exploring Hidden Mountain Trails",
      channel: "Travel Diaries",
      channelAvatar: "/traveler-avatar.png",
      views: "450K views",
      timestamp: "5 days ago",
    },
    {
      id: "5",
      thumbnail: "/music-production-studio.png",
      title: "Music Production Tips for Beginners",
      channel: "Beat Makers",
      channelAvatar: "/musician-avatar.png",
      views: "320K views",
      timestamp: "1 week ago",
    },
  ]

  const handleVideoClick = (videoId: string) => {
    router.push(`/watch/${videoId}`)
  }

  return (
    <div className="space-y-3">
      {suggestedVideos.map((video) => (
        <div key={video.id} className="flex gap-2 cursor-pointer group" onClick={() => handleVideoClick(video.id)}>
          {/* Thumbnail */}
          <div className="relative w-40 aspect-video rounded-lg overflow-hidden bg-muted shrink-0">
            <img
              src={video.thumbnail || "/placeholder.svg"}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">10:24</div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <p className="text-xs text-muted-foreground">{video.channel}</p>
            <p className="text-xs text-muted-foreground">
              {video.views} • {video.timestamp}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation()
              alert("More options")
            }}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  )
}
