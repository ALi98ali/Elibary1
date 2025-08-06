"use client"

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, BookOpen, Calendar, Sparkles, Play, Pause } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { cn } from '@/lib/utils'

interface HeroSlide {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  primaryButton: {
    text: string
    href: string
    icon?: React.ReactNode
  }
  secondaryButton: {
    text: string
    href: string
    icon?: React.ReactNode
  }
  badge?: {
    text: string
    icon?: React.ReactNode
  }
  gradient: string
  textColor: string
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "My Dad's Digital Library",
    subtitle: "Premium Digital Library",
    description: "Discover timeless wisdom through our curated collection of digital books",
    image: "/placeholder.svg?height=800&width=1200",
    primaryButton: {
      text: "Explore Collection",
      href: "/books",
      icon: <BookOpen className="h-5 w-5" />
    },
    secondaryButton: {
      text: "Upcoming Releases",
      href: "/books?category=Coming Soon",
      icon: <Calendar className="h-5 w-5" />
    },
    badge: {
      text: "Premium Digital Library",
      icon: <Sparkles className="h-4 w-4" />
    },
    gradient: "from-indigo-900 via-blue-900 to-purple-900",
    textColor: "text-white"
  },
  {
    id: 2,
    title: "Strategic Studies Collection",
    subtitle: "Expert Analysis & Research",
    description: "Access comprehensive strategic studies and research papers from leading experts",
    image: "/placeholder.svg?height=800&width=1200",
    primaryButton: {
      text: "Browse Studies",
      href: "/stratagic",
      icon: <BookOpen className="h-5 w-5" />
    },
    secondaryButton: {
      text: "Request Study",
      href: "/stratagic#request",
      icon: <Calendar className="h-5 w-5" />
    },
    badge: {
      text: "Expert Research",
      icon: <Sparkles className="h-4 w-4" />
    },
    gradient: "from-emerald-900 via-teal-900 to-cyan-900",
    textColor: "text-white"
  },
  {
    id: 3,
    title: "Instant Digital Access",
    subtitle: "Read Anywhere, Anytime",
    description: "Download and read your books instantly on any device with cloud synchronization",
    image: "/placeholder.svg?height=800&width=1200",
    primaryButton: {
      text: "Start Reading",
      href: "/books",
      icon: <BookOpen className="h-5 w-5" />
    },
    secondaryButton: {
      text: "Learn More",
      href: "/contact",
      icon: <Calendar className="h-5 w-5" />
    },
    badge: {
      text: "Cloud Access",
      icon: <Sparkles className="h-4 w-4" />
    },
    gradient: "from-purple-900 via-pink-900 to-rose-900",
    textColor: "text-white"
  }
]

export default function AnimatedHeroSlider() {
  const { t } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [isTransitioning])

  const prevSlide = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [isTransitioning])

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentSlide) return
    setIsTransitioning(true)
    setCurrentSlide(index)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [currentSlide, isTransitioning])

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide()
      if (e.key === 'ArrowRight') nextSlide()
      if (e.key === ' ') {
        e.preventDefault()
        setIsAutoPlaying(!isAutoPlaying)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [nextSlide, prevSlide, isAutoPlaying])

  const currentSlideData = heroSlides[currentSlide]

  return (
    <section className="relative min-h-[700px] flex items-center justify-center text-white overflow-hidden">
      {/* Background with smooth transitions */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br transition-all duration-1000 ease-in-out",
        currentSlideData.gradient
      )}>
        {/* Background Image with parallax effect */}
        <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
          <Image
            src={currentSlideData.image}
            alt={currentSlideData.title}
            fill
            className="object-cover opacity-20 transition-opacity duration-1000"
            priority
          />
        </div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute w-2 h-2 bg-white/20 rounded-full animate-pulse",
              `top-${Math.random() * 100}% left-${Math.random() * 100}%`
            )}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        {/* Badge */}
        {currentSlideData.badge && (
          <div className={cn(
            "mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 transition-all duration-500",
            isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          )}>
            {currentSlideData.badge.icon}
            <span className="text-sm font-medium">{currentSlideData.badge.text}</span>
          </div>
        )}

        {/* Title */}
        <h1 className={cn(
          "text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent transition-all duration-700",
          isTransitioning ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        )}>
          {currentSlideData.title}
        </h1>

        {/* Description */}
        <p className={cn(
          "text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-100",
          isTransitioning ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        )}>
          {currentSlideData.description}
        </p>

        {/* Action Buttons */}
        <div className={cn(
          "flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-200",
          isTransitioning ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        )}>
          <Link href={currentSlideData.primaryButton.href}>
            <Button
              size="lg"
              className="text-lg px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {currentSlideData.primaryButton.icon}
              <span className="ml-2">{currentSlideData.primaryButton.text}</span>
            </Button>
          </Link>
          
          <Link href={currentSlideData.secondaryButton.href}>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm bg-transparent transition-all duration-300 transform hover:scale-105"
            >
              {currentSlideData.secondaryButton.icon}
              <span className="ml-2">{currentSlideData.secondaryButton.text}</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 flex items-center">
        <Button
          variant="ghost"
          size="lg"
          onClick={prevSlide}
          disabled={isTransitioning}
          className="text-white hover:bg-white/10 backdrop-blur-sm rounded-full p-3 transition-all duration-300 transform hover:scale-110"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      </div>

      <div className="absolute inset-y-0 right-4 flex items-center">
        <Button
          variant="ghost"
          size="lg"
          onClick={nextSlide}
          disabled={isTransitioning}
          className="text-white hover:bg-white/10 backdrop-blur-sm rounded-full p-3 transition-all duration-300 transform hover:scale-110"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300 transform hover:scale-125",
              index === currentSlide
                ? "bg-white shadow-lg"
                : "bg-white/40 hover:bg-white/60"
            )}
          />
        ))}
      </div>

      {/* Auto-play Control */}
      <div className="absolute bottom-8 right-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="text-white hover:bg-white/10 backdrop-blur-sm rounded-full p-2 transition-all duration-300"
          title={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-100 ease-linear"
          style={{
            width: isAutoPlaying ? '100%' : '0%',
            animation: isAutoPlaying ? 'progress 5s linear infinite' : 'none'
          }}
        />
      </div>

      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </section>
  )
}