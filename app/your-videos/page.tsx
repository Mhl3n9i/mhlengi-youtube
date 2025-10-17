"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Upload, Video } from "lucide-react"

export default function YourVideosPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar />
      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Your Videos</h1>
            <Button onClick={() => alert("Upload video feature coming soon!")}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Video
            </Button>
          </div>

          <div className="text-center py-12">
            <div className="flex justify-center mb-4">
              <div className="p-6 bg-secondary rounded-full">
                <Video className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-2">No videos uploaded yet</h2>
            <p className="text-muted-foreground mb-6">Start creating content and upload your first video!</p>
            <Button onClick={() => alert("Upload video feature coming soon!")}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Your First Video
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
