"use client"

import { Home, TrendingUp, Video, Clock, ThumbsUp, PlaySquare, Flame, ChevronDown, Library } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useRouter, usePathname } from "next/navigation"

export function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const mainLinks = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Flame, label: "Shorts", path: "/shorts" },
    { icon: PlaySquare, label: "Subscriptions", path: "/subscriptions" },
  ]

  const libraryLinks = [
    { icon: Library, label: "Library", path: "/library" },
    { icon: Clock, label: "History", path: "/history" },
    { icon: Video, label: "Your videos", path: "/your-videos" },
    { icon: Clock, label: "Watch Later", path: "/watch-later" },
    { icon: ThumbsUp, label: "Liked videos", path: "/liked" },
  ]

  const trendingLinks = [{ icon: TrendingUp, label: "Trending", path: "/trending" }]

  const subscribedChannels = [
    { name: "Code Masters", avatar: "/developer-avatar.png", isLive: false },
    { name: "Gaming Pro", avatar: "/gamer-avatar.png", isLive: true },
    { name: "Tasty Kitchen", avatar: "/chef-avatar.png", isLive: false },
    { name: "Travel Diaries", avatar: "/traveler-avatar.png", isLive: false },
    { name: "Beat Makers", avatar: "/musician-avatar.png", isLive: false },
    { name: "Fit Life", avatar: "/fitness-trainer-avatar.png", isLive: false },
    { name: "Science Hub", avatar: "/scientist-avatar.png", isLive: true },
  ]

  const handleLinkClick = (path: string) => {
    router.push(path)
  }

  const handleChannelClick = (channelName: string) => {
    alert(`Navigate to channel: ${channelName}\n\nChannel pages coming soon!`)
  }

  const isActive = (path: string) => pathname === path

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-60 border-r border-border bg-background hidden lg:block z-40">
      <ScrollArea className="h-full">
        <div className="py-3 px-3 space-y-1">
          {mainLinks.map((link) => (
            <Button
              key={link.label}
              variant={isActive(link.path) ? "secondary" : "ghost"}
              className="w-full justify-start gap-6 px-3 h-10"
              onClick={() => handleLinkClick(link.path)}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Button>
          ))}
        </div>

        <div className="border-t border-border my-2" />

        <div className="py-3 px-3 space-y-1">
          <h3 className="px-3 mb-2 text-sm font-semibold text-muted-foreground">Library</h3>
          {libraryLinks.map((link) => (
            <Button
              key={link.label}
              variant={isActive(link.path) ? "secondary" : "ghost"}
              className="w-full justify-start gap-6 px-3 h-10"
              onClick={() => handleLinkClick(link.path)}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Button>
          ))}
        </div>

        <div className="border-t border-border my-2" />

        <div className="py-3 px-3 space-y-1">
          <h3 className="px-3 mb-2 text-sm font-semibold text-muted-foreground">Subscriptions</h3>
          {subscribedChannels.map((channel) => (
            <Button
              key={channel.name}
              variant="ghost"
              className="w-full justify-start gap-3 px-3 h-10"
              onClick={() => handleChannelClick(channel.name)}
            >
              <div className="relative">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={channel.avatar || "/placeholder.svg"} alt={channel.name} />
                  <AvatarFallback>{channel.name[0]}</AvatarFallback>
                </Avatar>
                {channel.isLive && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background" />
                )}
              </div>
              <span className="text-sm truncate">{channel.name}</span>
            </Button>
          ))}
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 px-3 h-10 text-muted-foreground"
            onClick={() => alert("Show more subscriptions")}
          >
            <ChevronDown className="h-5 w-5" />
            <span className="text-sm">Show more</span>
          </Button>
        </div>

        <div className="border-t border-border my-2" />

        <div className="py-3 px-3 space-y-1">
          <h3 className="px-3 mb-2 text-sm font-semibold text-muted-foreground">Explore</h3>
          {trendingLinks.map((link) => (
            <Button
              key={link.label}
              variant={isActive(link.path) ? "secondary" : "ghost"}
              className="w-full justify-start gap-6 px-3 h-10"
              onClick={() => handleLinkClick(link.path)}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  )
}
