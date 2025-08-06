import { useMemo } from 'react'
import type { FilterState } from '../components/search-filter'

export interface Book {
  id: string
  title: string
  author: string
  cover: string
  downloadUrl: string
  progress: number
  rating: number
  category: string
  readTime: string
  lastRead: string
}

export function useBookFilters(books: Book[], filters: FilterState) {
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = [...books]

    // Apply search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
      )
    }

    // Apply category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(book =>
        filters.categories.includes(book.category)
      )
    }

    // Apply progress range filter
    filtered = filtered.filter(book =>
      book.progress >= filters.progressRange[0] &&
      book.progress <= filters.progressRange[1]
    )

    // Apply rating range filter
    filtered = filtered.filter(book =>
      book.rating >= filters.ratingRange[0] &&
      book.rating <= filters.ratingRange[1]
    )

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase()
          bValue = b.title.toLowerCase()
          break
        case 'author':
          aValue = a.author.toLowerCase()
          bValue = b.author.toLowerCase()
          break
        case 'rating':
          aValue = a.rating
          bValue = b.rating
          break
        case 'progress':
          aValue = a.progress
          bValue = b.progress
          break
        case 'lastRead':
          // Convert "X days ago" to sortable number
          aValue = convertLastReadToNumber(a.lastRead)
          bValue = convertLastReadToNumber(b.lastRead)
          break
        default:
          aValue = a.title.toLowerCase()
          bValue = b.title.toLowerCase()
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return filters.sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      } else {
        return filters.sortOrder === 'asc' 
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number)
      }
    })

    return filtered
  }, [books, filters])

  const availableCategories = useMemo(() => {
    const categories = [...new Set(books.map(book => book.category))]
    return categories.sort()
  }, [books])

  return {
    filteredBooks: filteredAndSortedBooks,
    availableCategories,
    totalResults: filteredAndSortedBooks.length
  }
}

function convertLastReadToNumber(lastRead: string): number {
  // Convert "X days ago", "X week ago", etc. to number for sorting
  const match = lastRead.match(/(\d+)\s+(day|week|month)s?\s+ago/)
  if (!match) return 0

  const [, num, unit] = match
  const number = parseInt(num)

  switch (unit) {
    case 'day':
      return number
    case 'week':
      return number * 7
    case 'month':
      return number * 30
    default:
      return 0
  }
}
