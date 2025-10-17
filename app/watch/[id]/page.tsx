"use client"

import { Header } from "@/components/header"
import { VideoPlayer } from "@/components/video-player"
import { VideoInfo } from "@/components/video-info"
import { CommentSection } from "@/components/comment-section"
import { SuggestedVideos } from "@/components/suggested-videos"
import { useParams } from "next/navigation"
import { useEffect } from "react"
import { addToWatchHistory } from "@/lib/user-data"

export default function WatchPage() {
  const params = useParams()
  const videoId = params.id as string

  useEffect(() => {
    if (videoId) {
      addToWatchHistory(videoId)
    }
  }, [videoId])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-14">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 p-6">
            {/* Main content */}
            <div className="flex-1 min-w-0">
              <VideoPlayer videoId={videoId} />
              <VideoInfo videoId={videoId} />
              <CommentSection videoId={videoId} />
            </div>

            {/* Sidebar with suggested videos */}
            <div className="lg:w-[400px] xl:w-[450px]">
              <SuggestedVideos currentVideoId={videoId} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
