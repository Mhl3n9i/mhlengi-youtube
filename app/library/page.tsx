"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, ThumbsUp, PlaySquare, History } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { getUserData, type Playlist } from "@/lib/user-data"

export default function LibraryPage() {
  const router = useRouter()
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [historyCount, setHistoryCount] = useState(0)
  const [likedCount, setLikedCount] = useState(0)
  const [watchLaterCount, setWatchLaterCount] = useState(0)

  useEffect(() => {
    const userData = getUserData()
    setPlaylists(userData.playlists)
    setHistoryCount(userData.watchHistory.length)
    setLikedCount(userData.likedVideos.length)
    setWatchLaterCount(userData.watchLater.length)
  }, [])

  const libraryItems = [
    {
      icon: History,
      title: "History",
      count: historyCount,
      path: "/history",
    },
    {
      icon: ThumbsUp,
      title: "Liked videos",
      count: likedCount,
      path: "/liked",
    },
    {
      icon: Clock,
      title: "Watch Later",
      count: watchLaterCount,
      path: "/watch-later",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6">Library</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {libraryItems.map((item) => (
              <Card key={item.title} className="cursor-pointer hover:bg-accent" onClick={() => router.push(item.path)}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.count} videos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Playlists</h2>
            <Button onClick={() => alert("Create new playlist feature coming soon!")}>Create Playlist</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {playlists.map((playlist) => (
              <Card key={playlist.id} className="cursor-pointer hover:bg-accent">
                <CardContent className="p-4">
                  <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                    <PlaySquare className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold mb-1">{playlist.name}</h3>
                  <p className="text-sm text-muted-foreground">{playlist.videoCount} videos</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
