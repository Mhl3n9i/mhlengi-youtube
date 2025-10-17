 "use client"

import React from "react"
import { Menu, Search, Video, Bell, User, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
  }
}

export function Header() {
  const router = useRouter()
  const [isDark, setIsDark] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)

    if (newIsDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleMenuToggle = () => {
    const sidebar = document.querySelector("aside")
    if (sidebar) {
      sidebar.classList.toggle("hidden")
    }
  }

  const handleCreateVideo = () => {
    router.push("/your-videos")
  }

  const handleNotifications = () => {
    alert("Notifications - You have 3 new notifications")
  }

  const handleUserMenu = () => {
    alert("User menu - Account settings, Sign out, etc.")
  }

  const handleLogoClick = () => {
    router.push("/")
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-4 bg-background px-4 py-2 border-b border-border">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="shrink-0 lg:hidden" onClick={handleMenuToggle}>
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-1 cursor-pointer" onClick={handleLogoClick}>
          <div className="flex items-center justify-center w-9 h-9 bg-primary rounded-lg">
            <Video className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="youtube-text">YouTube</span>
        </div>
      </div>

      {/* Center search */}
      <div className="flex-1 max-w-2xl mx-4">
        <div className="flex items-center gap-0">
          <div className="relative flex-1">
            <Input
              type="search"
              placeholder="Search"
              className="w-full rounded-r-none border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="rounded-l-none border-l-0 bg-secondary hover:bg-secondary/80"
            onClick={handleSearch}
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="hidden sm:flex">
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
        <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handleCreateVideo}>
          <Video className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handleNotifications}>
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={handleUserMenu}>
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}