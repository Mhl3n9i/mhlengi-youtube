"use client"

export interface Playlist {
  id: string
  name: string
  videos: string[] // video IDs
  thumbnail: string
  videoCount: number
  visibility: "public" | "private" | "unlisted"
  createdAt: Date
}

export interface UserData {
  watchHistory: string[]
  likedVideos: string[]
  watchLater: string[]
  playlists: Playlist[]
  subscriptions: string[]
}

const STORAGE_KEY = "youtube_clone_user_data"

export function getUserData(): UserData {
  if (typeof window === "undefined") {
    return getDefaultUserData()
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      const data = JSON.parse(stored)
      // Convert date strings back to Date objects
      data.playlists = data.playlists.map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt),
      }))
      return data
    } catch {
      return getDefaultUserData()
    }
  }
  return getDefaultUserData()
}

function getDefaultUserData(): UserData {
  return {
    watchHistory: [],
    likedVideos: [],
    watchLater: [],
    playlists: [
      {
        id: "1",
        name: "Watch Later",
        videos: [],
        thumbnail: "/placeholder.svg?height=180&width=320",
        videoCount: 0,
        visibility: "private",
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Liked Videos",
        videos: [],
        thumbnail: "/placeholder.svg?height=180&width=320",
        videoCount: 0,
        visibility: "private",
        createdAt: new Date(),
      },
    ],
    subscriptions: ["Code Masters", "Gaming Pro", "Tasty Kitchen"],
  }
}

export function saveUserData(data: UserData) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }
}

export function addToWatchHistory(videoId: string) {
  const data = getUserData()
  // Remove if already exists to move to front
  data.watchHistory = data.watchHistory.filter((id) => id !== videoId)
  data.watchHistory.unshift(videoId)
  // Keep only last 50 videos
  if (data.watchHistory.length > 50) {
    data.watchHistory = data.watchHistory.slice(0, 50)
  }
  saveUserData(data)
}

export function toggleLikeVideo(videoId: string): boolean {
  const data = getUserData()
  const index = data.likedVideos.indexOf(videoId)
  if (index > -1) {
    data.likedVideos.splice(index, 1)
    saveUserData(data)
    return false
  } else {
    data.likedVideos.push(videoId)
    saveUserData(data)
    return true
  }
}

export function isVideoLiked(videoId: string): boolean {
  const data = getUserData()
  return data.likedVideos.includes(videoId)
}

export function toggleWatchLater(videoId: string): boolean {
  const data = getUserData()
  const index = data.watchLater.indexOf(videoId)
  if (index > -1) {
    data.watchLater.splice(index, 1)
    saveUserData(data)
    return false
  } else {
    data.watchLater.push(videoId)
    saveUserData(data)
    return true
  }
}

export function isInWatchLater(videoId: string): boolean {
  const data = getUserData()
  return data.watchLater.includes(videoId)
}

export function createPlaylist(name: string): Playlist {
  const data = getUserData()
  const newPlaylist: Playlist = {
    id: Date.now().toString(),
    name,
    videos: [],
    thumbnail: "/placeholder.svg?height=180&width=320",
    videoCount: 0,
    visibility: "private",
    createdAt: new Date(),
  }
  data.playlists.push(newPlaylist)
  saveUserData(data)
  return newPlaylist
}

export function addToPlaylist(playlistId: string, videoId: string) {
  const data = getUserData()
  const playlist = data.playlists.find((p) => p.id === playlistId)
  if (playlist && !playlist.videos.includes(videoId)) {
    playlist.videos.push(videoId)
    playlist.videoCount = playlist.videos.length
    saveUserData(data)
  }
}

export function removeFromPlaylist(playlistId: string, videoId: string) {
  const data = getUserData()
  const playlist = data.playlists.find((p) => p.id === playlistId)
  if (playlist) {
    playlist.videos = playlist.videos.filter((id) => id !== videoId)
    playlist.videoCount = playlist.videos.length
    saveUserData(data)
  }
}

export function toggleSubscription(channelName: string): boolean {
  const data = getUserData()
  const index = data.subscriptions.indexOf(channelName)
  if (index > -1) {
    data.subscriptions.splice(index, 1)
    saveUserData(data)
    return false
  } else {
    data.subscriptions.push(channelName)
    saveUserData(data)
    return true
  }
}

export function isSubscribed(channelName: string): boolean {
  const data = getUserData()
  return data.subscriptions.includes(channelName)
}
