export interface Video {
  id: string
  thumbnail: string
  title: string
  channel: string
  channelAvatar: string
  views: string
  timestamp: string
  duration: string
  description: string
  category: string
  tags: string[]
}

export const videoDatabase: Video[] = [
  {
    id: "1",
    thumbnail: "/tech-tutorial-coding.jpg",
    title: "Building a Full-Stack App with Next.js 15 - Complete Tutorial",
    channel: "Code Masters",
    channelAvatar: "/developer-avatar.png",
    views: "1.2M views",
    timestamp: "2 days ago",
    duration: "45:32",
    description: "Learn how to build a complete full-stack application using Next.js 15",
    category: "Technology",
    tags: ["nextjs", "tutorial", "coding", "web development", "programming"],
  },
  {
    id: "2",
    thumbnail: "/gaming-stream-colorful.jpg",
    title: "Epic Gaming Moments - Best Plays of the Week",
    channel: "Gaming Pro",
    channelAvatar: "/gamer-avatar.png",
    views: "856K views",
    timestamp: "1 day ago",
    duration: "12:45",
    description: "Check out the most epic gaming moments from this week",
    category: "Gaming",
    tags: ["gaming", "gameplay", "highlights", "epic", "moments"],
  },
  {
    id: "3",
    thumbnail: "/cooking-recipe-food.png",
    title: "Easy 15-Minute Dinner Recipes You'll Love",
    channel: "Tasty Kitchen",
    channelAvatar: "/chef-avatar.png",
    views: "2.3M views",
    timestamp: "3 days ago",
    duration: "18:20",
    description: "Quick and delicious dinner recipes perfect for busy weeknights",
    category: "Food",
    tags: ["cooking", "recipe", "food", "dinner", "easy"],
  },
  {
    id: "4",
    thumbnail: "/travel-vlog-mountains.jpg",
    title: "Exploring Hidden Gems in the Swiss Alps",
    channel: "Travel Diaries",
    channelAvatar: "/traveler-avatar.png",
    views: "645K views",
    timestamp: "5 days ago",
    duration: "25:15",
    description: "Join me as I explore the beautiful Swiss Alps and discover hidden locations",
    category: "Travel",
    tags: ["travel", "vlog", "switzerland", "mountains", "adventure"],
  },
  {
    id: "5",
    thumbnail: "/music-production-studio.png",
    title: "How to Produce Music Like a Pro - Beginner's Guide",
    channel: "Beat Makers",
    channelAvatar: "/musician-avatar.png",
    views: "423K views",
    timestamp: "1 week ago",
    duration: "32:10",
    description: "Complete guide to music production for beginners",
    category: "Music",
    tags: ["music", "production", "tutorial", "beats", "audio"],
  },
  {
    id: "6",
    thumbnail: "/fitness-workout-gym.png",
    title: "30-Day Fitness Challenge - Transform Your Body",
    channel: "Fit Life",
    channelAvatar: "/fitness-trainer-avatar.png",
    views: "1.8M views",
    timestamp: "4 days ago",
    duration: "15:30",
    description: "Start your fitness journey with this 30-day challenge",
    category: "Fitness",
    tags: ["fitness", "workout", "exercise", "health", "challenge"],
  },
  {
    id: "7",
    thumbnail: "/science-experiment-lab.jpg",
    title: "Mind-Blowing Science Experiments You Can Do at Home",
    channel: "Science Hub",
    channelAvatar: "/scientist-avatar.png",
    views: "934K views",
    timestamp: "6 days ago",
    duration: "20:45",
    description: "Amazing science experiments that you can try at home",
    category: "Education",
    tags: ["science", "experiment", "education", "learning", "fun"],
  },
  {
    id: "8",
    thumbnail: "/art-painting-creative.jpg",
    title: "Watercolor Painting Techniques for Beginners",
    channel: "Art Studio",
    channelAvatar: "/artist-avatar.png",
    views: "512K views",
    timestamp: "2 weeks ago",
    duration: "28:00",
    description: "Learn essential watercolor painting techniques",
    category: "Art",
    tags: ["art", "painting", "watercolor", "tutorial", "creative"],
  },
  {
    id: "9",
    thumbnail: "/smartphone-review-tech.jpg",
    title: "Latest Smartphone Review - Is It Worth the Hype?",
    channel: "Tech Reviews",
    channelAvatar: "/tech-reviewer.png",
    views: "1.5M views",
    timestamp: "3 days ago",
    duration: "16:22",
    description: "In-depth review of the latest flagship smartphone",
    category: "Technology",
    tags: ["smartphone", "review", "tech", "gadget", "mobile"],
  },
  {
    id: "10",
    thumbnail: "/comedy-office-pranks.jpg",
    title: "Hilarious Office Pranks Compilation",
    channel: "Comedy Central",
    channelAvatar: "/comedian-avatar.jpg",
    views: "3.2M views",
    timestamp: "1 day ago",
    duration: "10:15",
    description: "The funniest office pranks that will make you laugh",
    category: "Comedy",
    tags: ["comedy", "pranks", "funny", "office", "humor"],
  },
  {
    id: "11",
    thumbnail: "/documentary-nature-wildlife.jpg",
    title: "The Secret Life of Wild Animals - Nature Documentary",
    channel: "Nature Films",
    channelAvatar: "/nature-photographer-avatar.png",
    views: "2.7M views",
    timestamp: "1 week ago",
    duration: "52:30",
    description: "Explore the fascinating world of wildlife in this documentary",
    category: "Documentary",
    tags: ["nature", "documentary", "wildlife", "animals", "education"],
  },
  {
    id: "12",
    thumbnail: "/fashion-style-clothing.jpg",
    title: "Spring Fashion Trends 2025 - Style Guide",
    channel: "Fashion Forward",
    channelAvatar: "/fashion-model-avatar.png",
    views: "789K views",
    timestamp: "5 days ago",
    duration: "14:50",
    description: "Discover the hottest fashion trends for spring 2025",
    category: "Fashion",
    tags: ["fashion", "style", "trends", "clothing", "outfit"],
  },
  {
    id: "13",
    thumbnail: "/javascript-tutorial.png",
    title: "JavaScript ES2024 - New Features Explained",
    channel: "Code Masters",
    channelAvatar: "/developer-avatar.png",
    views: "567K views",
    timestamp: "1 week ago",
    duration: "35:40",
    description: "Learn about the latest JavaScript features in ES2024",
    category: "Technology",
    tags: ["javascript", "programming", "tutorial", "coding", "es2024"],
  },
  {
    id: "14",
    thumbnail: "/yoga-meditation.png",
    title: "Morning Yoga Routine for Beginners - 20 Minutes",
    channel: "Fit Life",
    channelAvatar: "/fitness-trainer-avatar.png",
    views: "1.1M views",
    timestamp: "2 days ago",
    duration: "20:00",
    description: "Start your day with this relaxing yoga routine",
    category: "Fitness",
    tags: ["yoga", "meditation", "fitness", "wellness", "morning"],
  },
  {
    id: "15",
    thumbnail: "/guitar-lesson-music.jpg",
    title: "Learn Guitar in 30 Days - Day 1",
    channel: "Beat Makers",
    channelAvatar: "/musician-avatar.png",
    views: "892K views",
    timestamp: "3 days ago",
    duration: "22:15",
    description: "Begin your guitar journey with this comprehensive course",
    category: "Music",
    tags: ["guitar", "music", "lesson", "tutorial", "beginner"],
  },
  {
    id: "16",
    thumbnail: "/baking-dessert.jpg",
    title: "Perfect Chocolate Cake Recipe - Moist and Delicious",
    channel: "Tasty Kitchen",
    channelAvatar: "/chef-avatar.png",
    views: "1.9M views",
    timestamp: "4 days ago",
    duration: "12:30",
    description: "Bake the perfect chocolate cake with this easy recipe",
    category: "Food",
    tags: ["baking", "cake", "dessert", "recipe", "chocolate"],
  },
  {
    id: "17",
    thumbnail: "/space-astronomy.jpg",
    title: "Journey Through the Solar System - 4K Documentary",
    channel: "Science Hub",
    channelAvatar: "/scientist-avatar.png",
    views: "3.5M views",
    timestamp: "1 week ago",
    duration: "48:20",
    description: "Explore our solar system in stunning 4K resolution",
    category: "Education",
    tags: ["space", "astronomy", "documentary", "science", "planets"],
  },
  {
    id: "18",
    thumbnail: "/photography-tips.png",
    title: "10 Photography Tips That Changed My Life",
    channel: "Art Studio",
    channelAvatar: "/artist-avatar.png",
    views: "678K views",
    timestamp: "6 days ago",
    duration: "18:45",
    description: "Essential photography tips for stunning photos",
    category: "Art",
    tags: ["photography", "tips", "camera", "tutorial", "creative"],
  },
  {
    id: "19",
    thumbnail: "/ultimate-gaming-setup.png",
    title: "Ultimate Gaming Setup Tour 2025 - $10,000 Build",
    channel: "Gaming Pro",
    channelAvatar: "/gamer-avatar.png",
    views: "2.1M views",
    timestamp: "2 days ago",
    duration: "15:55",
    description: "Check out my ultimate gaming setup with all the latest gear",
    category: "Gaming",
    tags: ["gaming", "setup", "pc", "tech", "build"],
  },
  {
    id: "20",
    thumbnail: "/travel-japan.jpg",
    title: "2 Weeks in Japan - Complete Travel Guide",
    channel: "Travel Diaries",
    channelAvatar: "/traveler-avatar.png",
    views: "1.4M views",
    timestamp: "1 week ago",
    duration: "42:10",
    description: "Everything you need to know for traveling to Japan",
    category: "Travel",
    tags: ["travel", "japan", "guide", "vlog", "asia"],
  },
]

export function searchVideos(query: string): Video[] {
  if (!query.trim()) {
    return videoDatabase
  }

  const searchTerm = query.toLowerCase()

  return videoDatabase.filter((video) => {
    const titleMatch = video.title.toLowerCase().includes(searchTerm)
    const channelMatch = video.channel.toLowerCase().includes(searchTerm)
    const categoryMatch = video.category.toLowerCase().includes(searchTerm)
    const tagMatch = video.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    const descriptionMatch = video.description.toLowerCase().includes(searchTerm)

    return titleMatch || channelMatch || categoryMatch || tagMatch || descriptionMatch
  })
}

export function getVideoById(id: string): Video | undefined {
  return videoDatabase.find((video) => video.id === id)
}

export function getVideosByCategory(category: string): Video[] {
  return videoDatabase.filter((video) => video.category === category)
}
