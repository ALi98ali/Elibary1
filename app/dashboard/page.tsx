"use client"

import React from "react"
import { useUser } from "@clerk/nextjs" // or wherever you're importing it from
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Download, User, BookOpen, Clock, Star, TrendingUp, Calendar, Grid3X3, List, Eye } from 'lucide-react'
import { SearchFilter, ActiveFilters, type FilterState } from "@/components/search-filter" // Adjust the import path as necessary
import { useBookFilters, type Book } from "@/hooks/use-book-filters"

export default function DashboardPage() {
  const { isSignedIn, user } = useUser()
  const router = useRouter()

  if (!isSignedIn) {
    router.push("/login")
    return null
  }

  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = React.useState<FilterState>({
    searchQuery: '',
    categories: [],
    progressRange: [0, 100],
    ratingRange: [0, 5],
    sortBy: 'title',
    sortOrder: 'asc'
  })

  const mockUser = {
    firstName: user?.firstName || "User",
    username: user?.username || "username",
    imageUrl: user?.imageUrl || "/placeholder.svg?height=64&width=64",
    createdAt: new Date(user?.createdAt || new Date())
  }

// Mock data for full experience preview
  const mockBooks: Book[] = [
    {
      id: "1",
      title: "Atomic Habits",
      author: "James Clear",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 75,
      rating: 4.8,
      category: "Self-Help",
      readTime: "6h 30m",
      lastRead: "2 days ago"
    },
    {
      id: "2",
      title: "Deep Work",
      author: "Cal Newport",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 45,
      rating: 4.6,
      category: "Productivity",
      readTime: "7h 15m",
      lastRead: "1 week ago"
    },
    {
      id: "3",
      title: "The Pragmatic Programmer",
      author: "David Thomas",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 100,
      rating: 4.9,
      category: "Technology",
      readTime: "8h 45m",
      lastRead: "3 days ago"
    },
    {
      id: "4",
      title: "Clean Code",
      author: "Robert C. Martin",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 20,
      rating: 4.7,
      category: "Technology",
      readTime: "9h 20m",
      lastRead: "5 days ago"
    },
    {
      id: "5",
      title: "Zero to One",
      author: "Peter Thiel",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 60,
      rating: 4.5,
      category: "Business",
      readTime: "5h 40m",
      lastRead: "1 day ago"
    },
    {
      id: "6",
      title: "The Design of Everyday Things",
      author: "Don Norman",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 30,
      rating: 4.4,
      category: "Design",
      readTime: "6h 15m",
      lastRead: "4 days ago"
    },
    {
      id: "7",
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 85,
      rating: 4.6,
      category: "Psychology",
      readTime: "10h 30m",
      lastRead: "6 days ago"
    },
    {
      id: "8",
      title: "The Lean Startup",
      author: "Eric Ries",
      cover: "/placeholder.svg?height=200&width=150",
      downloadUrl: "#",
      progress: 0,
      rating: 4.3,
      category: "Business",
      readTime: "7h 45m",
      lastRead: "2 weeks ago"
    }
  ]

  const { filteredBooks, availableCategories, totalResults } = useBookFilters(mockBooks, filters)

  const stats = {
    totalBooks: mockBooks.length,
    completedBooks: mockBooks.filter(book => book.progress === 100).length,
    totalReadingTime: mockBooks.reduce((acc, book) => {
      const hours = parseFloat(book.readTime.split('h')[0])
      return acc + hours
    }, 0),
    averageRating: (mockBooks.reduce((acc, book) => acc + book.rating, 0) / mockBooks.length).toFixed(1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16 ring-4 ring-blue-100 dark:ring-blue-900">
                <AvatarImage src={mockUser.imageUrl || "/placeholder.svg"} alt={mockUser.firstName} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xl font-semibold">
                  {mockUser.firstName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                  Welcome back, {mockUser.firstName}!
                </h1>
                <p className="text-slate-600 dark:text-slate-300 text-lg">
                  Continue your reading journey
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Books</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.totalBooks}</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Completed</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.completedBooks}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Reading Time</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.totalReadingTime.toFixed(0)}h</p>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Rating</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.averageRating}</p>
                  </div>
                  <div className="h-12 w-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Library Section */}
        <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                Your Digital Library
              </CardTitle>
            </div>
            
            {/* Search and Filter */}
            <SearchFilter
              filters={filters}
              onFiltersChange={setFilters}
              availableCategories={availableCategories}
              totalResults={totalResults}
            />

            {/* Active Filters */}
            <ActiveFilters
              filters={filters}
              onFiltersChange={setFilters}
            />
          </CardHeader>
          <CardContent>
            {filteredBooks.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <p className="text-xl font-medium text-slate-600 dark:text-slate-400 mb-2">
                  {mockBooks.length === 0 ? "No books in your library yet" : "No books match your filters"}
                </p>
                <p className="text-slate-500 dark:text-slate-500">
                  {mockBooks.length === 0 
                    ? "Start building your digital collection today!" 
                    : "Try adjusting your search or filter criteria"
                  }
                </p>
                {mockBooks.length === 0 ? (
                  <Button className="mt-4">Browse Books</Button>
                ) : (
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setFilters({
                      searchQuery: '',
                      categories: [],
                      progressRange: [0, 100],
                      ratingRange: [0, 5],
                      sortBy: 'title',
                      sortOrder: 'asc'
                    })}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                : "space-y-4"
              }>
                {filteredBooks.map((book) => (
                  <Card key={book.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white dark:bg-slate-800 overflow-hidden">
                    {viewMode === 'grid' ? (
                      <div className="p-4">
                        <div className="relative mb-4">
                          <img
                            src={book.cover || "/placeholder.svg"}
                            alt={book.title}
                            className="w-full h-48 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-300"
                          />
                          <Badge className="absolute top-2 right-2 bg-white/90 text-slate-700 hover:bg-white">
                            {book.category}
                          </Badge>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {book.title}
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{book.author}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600 dark:text-slate-400">Progress</span>
                              <span className="font-medium text-slate-900 dark:text-white">{book.progress}%</span>
                            </div>
                            <Progress value={book.progress} className="h-2" />
                          </div>

                          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 mr-1" />
                              <span>{book.rating}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{book.readTime}</span>
                            </div>
                          </div>

                          <div className="flex space-x-2 pt-2">
                            <Button size="sm" className="flex-1" asChild>
                              <a href={`/library/${book.id}`}>
                                <Eye className="h-4 w-4 mr-2" />
                                Read
                              </a>
                            </Button>
                            <Button size="sm" variant="outline" asChild>
                              <a href={book.downloadUrl} download>
                                <Download className="h-4 w-4" />
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4">
                        <div className="flex items-center space-x-4">
                          <img
                            src={book.cover || "/placeholder.svg"}
                            alt={book.title}
                            className="w-16 h-20 object-cover rounded-md shadow-sm"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                  {book.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{book.author}</p>
                                <div className="flex items-center space-x-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                                  <Badge variant="secondary" className="text-xs">{book.category}</Badge>
                                  <div className="flex items-center">
                                    <Star className="h-3 w-3 text-yellow-500 mr-1" />
                                    <span>{book.rating}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Clock className="h-3 w-3 mr-1" />
                                    <span>{book.readTime}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2 ml-4">
                                <Button size="sm" asChild>
                                  <a href={`/library/${book.id}`}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    Read
                                  </a>
                                </Button>
                                <Button size="sm" variant="outline" asChild>
                                  <a href={book.downloadUrl} download>
                                    <Download className="h-4 w-4" />
                                  </a>
                                </Button>
                              </div>
                            </div>
                            <div className="mt-3">
                              <div className="flex items-center justify-between text-sm mb-1">
                                <span className="text-slate-600 dark:text-slate-400">Progress</span>
                                <span className="font-medium text-slate-900 dark:text-white">{book.progress}%</span>
                              </div>
                              <Progress value={book.progress} className="h-2" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
