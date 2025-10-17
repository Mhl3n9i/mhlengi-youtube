import { VideoCard } from "@/components/video-card"
import { videoDatabase, type Video } from "@/lib/video-database"

interface VideoGridProps {
  videos?: Video[]
}

export function VideoGrid({ videos = videoDatabase }: VideoGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
      {videos.map((video) => (
        <VideoCard key={video.id} {...video} />
      ))}
    </div>
  )
}
