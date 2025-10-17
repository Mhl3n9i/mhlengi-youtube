"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoGrid } from "@/components/video-grid"
import { useEffect, useState } from "react"
import { getUserData } from "@/lib/user-data"
import { videoDatabase, type Video } from "@/lib/video-database"

export default function WatchLaterPage() {
  const [watchLaterVideos, setWatchLaterVideos] = useState<Video[]>([])

  useEffect(() => {
    const userData = getUserData()
    const videos = userData.watchLater
      .map((id) => videoDatabase.find((v) => v.id === id))
      .filter((v): v is Video => v !== undefined)
    setWatchLaterVideos(videos)
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Watch Later</h1>
          {watchLaterVideos.length > 0 ? (
            <VideoGrid videos={watchLaterVideos} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos saved for later. Add videos to watch them later!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
