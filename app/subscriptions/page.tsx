"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoGrid } from "@/components/video-grid"
import { videoDatabase } from "@/lib/video-database"
import { getUserData } from "@/lib/user-data"
import { useEffect, useState } from "react"

export default function SubscriptionsPage() {
  const [subscribedVideos, setSubscribedVideos] = useState(videoDatabase)

  useEffect(() => {
    const userData = getUserData()
    const videos = videoDatabase.filter((video) => userData.subscriptions.includes(video.channel))
    setSubscribedVideos(videos)
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Subscriptions</h1>
          {subscribedVideos.length > 0 ? (
            <VideoGrid videos={subscribedVideos} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos from your subscriptions yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
