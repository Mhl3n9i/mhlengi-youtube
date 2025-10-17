"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, Bell, Clock } from "lucide-react"
import { useState, useEffect } from "react"
import {
  toggleLikeVideo,
  isVideoLiked,
  toggleSubscription,
  isSubscribed,
  toggleWatchLater,
  isInWatchLater,
} from "@/lib/user-data"
import { getVideoById } from "@/lib/video-database"

interface VideoInfoProps {
  videoId: string
}

export function VideoInfo({ videoId }: VideoInfoProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isDisliked, setIsDisliked] = useState(false)
  const [isSubscribedState, setIsSubscribedState] = useState(false)
  const [isInWatchLaterState, setIsInWatchLaterState] = useState(false)
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [videoData, setVideoData] = useState<any>(null)

  useEffect(() => {
    const video = getVideoById(videoId)
    setVideoData(video)
    setIsLiked(isVideoLiked(videoId))
    setIsInWatchLaterState(isInWatchLater(videoId))
    if (video) {
      setIsSubscribedState(isSubscribed(video.channel))
    }
  }, [videoId])

  if (!videoData) {
    return <div className="mt-4">Loading...</div>
  }

  const handleLike = () => {
    const newLiked = toggleLikeVideo(videoId)
    setIsLiked(newLiked)
    if (newLiked && isDisliked) setIsDisliked(false)
  }

  const handleDislike = () => {
    setIsDisliked(!isDisliked)
    if (isLiked) {
      toggleLikeVideo(videoId)
      setIsLiked(false)
    }
  }

  const handleSubscribe = () => {
    const newSubscribed = toggleSubscription(videoData.channel)
    setIsSubscribedState(newSubscribed)
  }

  const handleWatchLater = () => {
    const newState = toggleWatchLater(videoId)
    setIsInWatchLaterState(newState)
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    alert("Link copied to clipboard!")
  }

  const handleDownload = () => {
    alert("Download feature - In a real app, this would download the video")
  }

  return (
    <div className="mt-4">
      {/* Title */}
      <h1 className="text-xl font-bold mb-3">{videoData.title}</h1>

      {/* Channel info and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        {/* Channel info */}
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={videoData.channelAvatar || "/placeholder.svg"} alt={videoData.channel} />
            <AvatarFallback>{videoData.channel[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold">{videoData.channel}</p>
            <p className="text-sm text-muted-foreground">2.5M subscribers</p>
          </div>
          <Button
            onClick={handleSubscribe}
            className={isSubscribedState ? "bg-secondary text-secondary-foreground hover:bg-secondary/80" : ""}
          >
            {isSubscribedState ? (
              <>
                <Bell className="h-4 w-4 mr-2" />
                Subscribed
              </>
            ) : (
              "Subscribe"
            )}
          </Button>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-secondary rounded-full">
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-l-full ${isLiked ? "text-primary" : ""}`}
              onClick={handleLike}
            >
              <ThumbsUp className="h-4 w-4 mr-2" />
              {isLiked ? "Liked" : "Like"}
            </Button>
            <div className="w-px h-6 bg-border" />
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-r-full ${isDisliked ? "text-primary" : ""}`}
              onClick={handleDislike}
            >
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="secondary" size="sm" className="rounded-full" onClick={handleShare}>
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className={`rounded-full ${isInWatchLaterState ? "bg-primary/10" : ""}`}
            onClick={handleWatchLater}
          >
            <Clock className="h-4 w-4 mr-2" />
            {isInWatchLaterState ? "Saved" : "Save"}
          </Button>

          <Button variant="secondary" size="sm" className="rounded-full" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>

          <Button variant="secondary" size="icon" className="rounded-full">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Description */}
      <div className="bg-secondary rounded-xl p-4">
        <div className="flex items-center gap-2 text-sm font-semibold mb-2">
          <span>{videoData.views}</span>
          <span>•</span>
          <span>{videoData.timestamp}</span>
        </div>
        <p className={`text-sm whitespace-pre-line ${showFullDescription ? "" : "line-clamp-2"}`}>
          {videoData.description}
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 p-0 h-auto"
          onClick={() => setShowFullDescription(!showFullDescription)}
        >
          {showFullDescription ? "Show less" : "Show more"}
        </Button>
      </div>
    </div>
  )
}
