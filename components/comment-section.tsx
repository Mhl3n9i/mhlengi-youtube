"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ThumbsUp, ThumbsDown } from "lucide-react"
import { useState } from "react"

interface CommentSectionProps {
  videoId: string
}

export function CommentSection({ videoId }: CommentSectionProps) {
  const [commentText, setCommentText] = useState("")
  const [showCommentBox, setShowCommentBox] = useState(false)

  const comments = [
    {
      id: 1,
      author: "Tech Enthusiast",
      avatar: "/placeholder-user.jpg",
      text: "This is an amazing tutorial! Really helped me understand the concepts better.",
      likes: "234",
      timestamp: "2 days ago",
    },
    {
      id: 2,
      author: "Code Learner",
      avatar: "/placeholder-user.jpg",
      text: "Could you make a video about advanced TypeScript patterns?",
      likes: "89",
      timestamp: "1 day ago",
    },
    {
      id: 3,
      author: "Web Developer",
      avatar: "/placeholder-user.jpg",
      text: "The explanation at 15:30 was perfect. Thanks for the clear examples!",
      likes: "156",
      timestamp: "18 hours ago",
    },
  ]

  const handlePostComment = () => {
    if (commentText.trim()) {
      alert(`Comment posted: ${commentText}`)
      setCommentText("")
      setShowCommentBox(false)
    }
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-6">1,234 Comments</h2>

      {/* Add comment */}
      <div className="flex gap-4 mb-8">
        <Avatar className="h-10 w-10">
          <AvatarImage src="/placeholder-user.jpg" alt="You" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onFocus={() => setShowCommentBox(true)}
            className="min-h-[60px] resize-none"
          />
          {showCommentBox && (
            <div className="flex justify-end gap-2 mt-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setShowCommentBox(false)
                  setCommentText("")
                }}
              >
                Cancel
              </Button>
              <Button onClick={handlePostComment} disabled={!commentText.trim()}>
                Comment
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Comments list */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={comment.avatar || "/placeholder.svg"} alt={comment.author} />
              <AvatarFallback>{comment.author[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">{comment.author}</span>
                <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
              </div>
              <p className="text-sm mb-2">{comment.text}</p>
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  {comment.likes}
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  <ThumbsDown className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2">
                  Reply
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
