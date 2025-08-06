"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Search, Filter, X, SortAsc, SortDesc } from 'lucide-react'

export interface FilterState {
  searchQuery: string
  categories: string[]
  progressRange: [number, number]
  ratingRange: [number, number]
  sortBy: 'title' | 'author' | 'rating' | 'progress' | 'lastRead'
  sortOrder: 'asc' | 'desc'
}

interface SearchFilterProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  availableCategories: string[]
  totalResults: number
}

export function SearchFilter({ 
  filters, 
  onFiltersChange, 
  availableCategories,
  totalResults 
}: SearchFilterProps) {
  const [isFilterOpen, setIsFilterOpen] = React.useState(false)

  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const clearFilters = () => {
    onFiltersChange({
      searchQuery: '',
      categories: [],
      progressRange: [0, 100],
      ratingRange: [0, 5],
      sortBy: 'title',
      sortOrder: 'asc'
    })
  }

  const hasActiveFilters = 
    filters.searchQuery !== '' ||
    filters.categories.length > 0 ||
    filters.progressRange[0] !== 0 ||
    filters.progressRange[1] !== 100 ||
    filters.ratingRange[0] !== 0 ||
    filters.ratingRange[1] !== 5

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category]
    updateFilters({ categories: newCategories })
  }

  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4 flex-1">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search books, authors, or categories..."
            value={filters.searchQuery}
            onChange={(e) => updateFilters({ searchQuery: e.target.value })}
            className="pl-10 pr-4"
          />
          {filters.searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
              onClick={() => updateFilters({ searchQuery: '' })}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Filter Popover */}
        <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="relative">
              <Filter className="h-4 w-4 mr-2" />
              Filter
              {hasActiveFilters && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-blue-500">
                  !
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4" align="start">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 dark:text-white">Filters</h3>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    Clear all
                  </Button>
                )}
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Categories</Label>
                <div className="grid grid-cols-2 gap-2">
                  {availableCategories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={filters.categories.includes(category)}
                        onCheckedChange={() => toggleCategory(category)}
                      />
                      <Label
                        htmlFor={category}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {category}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Range */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  Reading Progress: {filters.progressRange[0]}% - {filters.progressRange[1]}%
                </Label>
                <Slider
                  value={filters.progressRange}
                  onValueChange={(value) => updateFilters({ progressRange: value as [number, number] })}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
              </div>

              {/* Rating Range */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  Rating: {filters.ratingRange[0]} - {filters.ratingRange[1]} stars
                </Label>
                <Slider
                  value={filters.ratingRange}
                  onValueChange={(value) => updateFilters({ ratingRange: value as [number, number] })}
                  max={5}
                  min={0}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Sort Options */}
        <div className="flex items-center gap-2">
          <Select
            value={filters.sortBy}
            onValueChange={(value) => updateFilters({ sortBy: value as FilterState['sortBy'] })}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="title">Title</SelectItem>
              <SelectItem value="author">Author</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="progress">Progress</SelectItem>
              <SelectItem value="lastRead">Last Read</SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateFilters({ 
              sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' 
            })}
          >
            {filters.sortOrder === 'asc' ? (
              <SortAsc className="h-4 w-4" />
            ) : (
              <SortDesc className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">
        {totalResults} {totalResults === 1 ? 'book' : 'books'}
      </div>
    </div>
  )
}

// Active Filters Display
export function ActiveFilters({ 
  filters, 
  onFiltersChange 
}: { 
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void 
}) {
  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates })
  }

  const removeCategory = (category: string) => {
    updateFilters({ 
      categories: filters.categories.filter(c => c !== category) 
    })
  }

  const hasActiveFilters = 
    filters.searchQuery !== '' ||
    filters.categories.length > 0 ||
    filters.progressRange[0] !== 0 ||
    filters.progressRange[1] !== 100 ||
    filters.ratingRange[0] !== 0 ||
    filters.ratingRange[1] !== 5

  if (!hasActiveFilters) return null

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-sm text-slate-600 dark:text-slate-400">Active filters:</span>
      
      {filters.searchQuery && (
        <Badge variant="secondary" className="gap-1">
          Search: "{filters.searchQuery}"
          <X 
            className="h-3 w-3 cursor-pointer" 
            onClick={() => updateFilters({ searchQuery: '' })}
          />
        </Badge>
      )}

      {filters.categories.map((category) => (
        <Badge key={category} variant="secondary" className="gap-1">
          {category}
          <X 
            className="h-3 w-3 cursor-pointer" 
            onClick={() => removeCategory(category)}
          />
        </Badge>
      ))}

      {(filters.progressRange[0] !== 0 || filters.progressRange[1] !== 100) && (
        <Badge variant="secondary" className="gap-1">
          Progress: {filters.progressRange[0]}%-{filters.progressRange[1]}%
          <X 
            className="h-3 w-3 cursor-pointer" 
            onClick={() => updateFilters({ progressRange: [0, 100] })}
          />
        </Badge>
      )}

      {(filters.ratingRange[0] !== 0 || filters.ratingRange[1] !== 5) && (
        <Badge variant="secondary" className="gap-1">
          Rating: {filters.ratingRange[0]}-{filters.ratingRange[1]} stars
          <X 
            className="h-3 w-3 cursor-pointer" 
            onClick={() => updateFilters({ ratingRange: [0, 5] })}
          />
        </Badge>
      )}
    </div>
  )
}
