"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoGrid } from "@/components/video-grid"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useEffect, useState } from "react"
import { getUserData, saveUserData } from "@/lib/user-data"
import { videoDatabase, type Video } from "@/lib/video-database"

export default function HistoryPage() {
  const [historyVideos, setHistoryVideos] = useState<Video[]>([])

  useEffect(() => {
    const userData = getUserData()
    const videos = userData.watchHistory
      .map((id) => videoDatabase.find((v) => v.id === id))
      .filter((v): v is Video => v !== undefined)
    setHistoryVideos(videos)
  }, [])

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear your watch history?")) {
      const userData = getUserData()
      userData.watchHistory = []
      saveUserData(userData)
      setHistoryVideos([])
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Watch History</h1>
            {historyVideos.length > 0 && (
              <Button variant="outline" onClick={clearHistory}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear History
              </Button>
            )}
          </div>
          {historyVideos.length > 0 ? (
            <VideoGrid videos={historyVideos} />
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos in your watch history yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
