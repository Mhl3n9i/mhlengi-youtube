"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoGrid } from "@/components/video-grid"
import { useEffect, useState } from "react"
import { getUserData } from "@/lib/user-data"
import { videoDatabase, type Video } from "@/lib/video-database"

export default function LikedPage() {
  const [likedVideos, setLikedVideos] = useState<Video[]>([])

  useEffect(() => {
    const userData = getUserData()
    const videos = userData.likedVideos
      .map((id) => videoDatabase.find((v) => v.id === id))
      .filter((v): v is Video => v !== undefined)
    setLikedVideos(videos)
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Liked Videos</h1>
          {likedVideos.length > 0 ? (
            <VideoGrid videos={likedVideos} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No liked videos yet. Start liking videos to see them here!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
