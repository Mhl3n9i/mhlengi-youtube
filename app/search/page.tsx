"use client"

import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { VideoCard } from "@/components/video-card"
import { searchVideos } from "@/lib/video-database"
import { Suspense } from "react"

function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const results = searchVideos(query)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar />

      <main className="lg:ml-60 pt-14">
        <div className="p-6">
          {/* Search info */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold mb-2">{query ? `Search results for "${query}"` : "All Videos"}</h1>
            <p className="text-muted-foreground">
              {results.length} {results.length === 1 ? "result" : "results"} found
            </p>
          </div>

          {/* Results grid */}
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {results.map((video) => (
                <VideoCard key={video.id} {...video} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-xl text-muted-foreground mb-2">No results found</p>
              <p className="text-sm text-muted-foreground">Try different keywords or check your spelling</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  )
}
