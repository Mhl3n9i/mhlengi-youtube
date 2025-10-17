"use client"

import type React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MoreVertical, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface VideoCardProps {
  id?: string
  thumbnail: string
  title: string
  channel: string
  channelAvatar: string
  views: string
  timestamp: string
}

export function VideoCard({ id = "1", thumbnail, title, channel, channelAvatar, views, timestamp }: VideoCardProps) {
  const [isHovering, setIsHovering] = useState(false)
  const router = useRouter()

  const handleVideoClick = () => {
    router.push(`/watch/${id}`)
  }

  const handleMoreClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    alert("More options menu")
  }

  return (
    <div className="group cursor-pointer" onClick={handleVideoClick}>
      {/* Thumbnail */}
      <div
        className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-3"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <img
          src={thumbnail || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        {isHovering && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center animate-in fade-in duration-200">
            <div className="bg-black/70 rounded-full p-3">
              <Play className="h-8 w-8 text-white fill-white" />
            </div>
          </div>
        )}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">12:34</div>
      </div>

      {/* Video info */}
      <div className="flex gap-3">
        <Avatar className="h-9 w-9 shrink-0">
          <AvatarImage src={channelAvatar || "/placeholder.svg"} alt={channel} />
          <AvatarFallback>{channel[0]}</AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm leading-tight line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{channel}</p>
          <p className="text-sm text-muted-foreground">
            {views} • {timestamp}
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleMoreClick}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
