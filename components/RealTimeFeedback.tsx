"use client"

import React, { useState, useCallback, useRef } from 'react'
import { useToast } from "@/contexts/ToastContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  AlertCircle, 
  Loader2, 
  CheckCircle, 
  XCircle, 
  Info, 
  Eye, 
  EyeOff,
  Search,
  Filter,
  Download,
  ShoppingCart,
  Heart,
  Share2
} from "lucide-react"

interface FeedbackConfig {
  enableLoading?: boolean
  showSuccess?: boolean
  showError?: boolean
  showWarning?: boolean
  showInfo?: boolean
  autoDismiss?: boolean
  dismissDelay?: number
  preventMultiple?: boolean
  rateLimit?: number
}

interface RealTimeFeedbackProps {
  children: React.ReactNode
  onAction: () => Promise<boolean>
  config?: FeedbackConfig
  successMessage?: string
  errorMessage?: string
  loadingMessage?: string
  disabled?: boolean
  className?: string
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export default function RealTimeFeedback({
  children,
  onAction,
  config = {},
  successMessage = "Action completed successfully",
  errorMessage = "An error occurred",
  loadingMessage = "Processing...",
  disabled = false,
  className = "",
  variant = "default",
  size = "default"
}: RealTimeFeedbackProps) {
  const { showSuccess, showError, showWarning, showInfo } = useToast()
  const { t } = useLanguage()
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [lastActionTime, setLastActionTime] = useState(0)
  const loadingToastRef = useRef<any>(null)
  const actionTimeoutRef = useRef<NodeJS.Timeout>()

  const {
    enableLoading = true,
    showSuccess: configShowSuccess = true,
    showError: configShowError = true,
    showWarning: configShowWarning = true,
    showInfo: configShowInfo = true,
    autoDismiss = true,
    dismissDelay = 4000,
    preventMultiple = true,
    rateLimit = 2000
  } = config

  const handleAction = useCallback(async () => {
    // Prevent multiple simultaneous actions
    if (isProcessing && preventMultiple) {
      return
    }

    // Rate limiting
    const now = Date.now()
    if (now - lastActionTime < rateLimit) {
      if (configShowWarning) {
        showWarning('Please wait before trying again', 'Rate Limited')
      }
      return
    }

    setIsProcessing(true)
    setLastActionTime(now)

    // Show loading toast using showToast directly to avoid naming conflicts
    if (enableLoading && loadingMessage) {
      const { showToast } = useToast()
      const message = loadingMessage || "Processing..."
      loadingToastRef.current = showToast({ 
        message, 
        type: "loading", 
        title: "Processing" 
      })
    }

    try {
      const success = await onAction()

      if (success) {
        if (configShowSuccess) {
          showSuccess(successMessage, 'Success')
        }
      } else {
        if (configShowError) {
          showError(errorMessage, 'Error')
        }
      }
    } catch (error: any) {
      if (configShowError) {
        showError(error.message || errorMessage, 'Error')
      }
    } finally {
      setIsProcessing(false)
      
      // Dismiss loading toast
      if (loadingToastRef.current) {
        loadingToastRef.current.dismiss()
      }

      // Auto dismiss success messages
      if (autoDismiss && configShowSuccess) {
        actionTimeoutRef.current = setTimeout(() => {
          // This would need to be implemented with the toast system
        }, dismissDelay)
      }
    }
  }, [
    isProcessing,
    lastActionTime,
    rateLimit,
    preventMultiple,
    enableLoading,
    configShowSuccess,
    configShowError,
    configShowWarning,
    onAction,
    loadingMessage,
    successMessage,
    errorMessage,
    showSuccess,
    showError,
    showWarning,
    autoDismiss,
    dismissDelay,
    configShowInfo
  ])

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (actionTimeoutRef.current) {
        clearTimeout(actionTimeoutRef.current)
      }
      if (loadingToastRef.current) {
        loadingToastRef.current.dismiss()
      }
    }
  }, [])

  return (
    <Button
      onClick={handleAction}
      disabled={disabled || isProcessing}
      className={className}
      variant={variant}
      size={size}
    >
      {isProcessing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
      {children}
    </Button>
  )
}

// Specialized feedback components for common actions
export function AddToCartButton({ 
  onAddToCart, 
  disabled = false,
  children = "Add to Cart",
  className = ""
}: {
  onAddToCart: () => Promise<boolean>
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onAddToCart}
      successMessage="Added to cart successfully!"
      errorMessage="Failed to add to cart"
      loadingMessage="Adding to cart..."
      disabled={disabled}
      className={`bg-blue-600 hover:bg-blue-700 ${className}`}
    >
      <ShoppingCart className="h-4 w-4 mr-2" />
      {children}
    </RealTimeFeedback>
  )
}

export function DownloadButton({ 
  onDownload, 
  disabled = false,
  children = "Download",
  className = ""
}: {
  onDownload: () => Promise<boolean>
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onDownload}
      successMessage="Download started!"
      errorMessage="Download failed"
      loadingMessage="Preparing download..."
      disabled={disabled}
      className={`bg-green-600 hover:bg-green-700 ${className}`}
    >
      <Download className="h-4 w-4 mr-2" />
      {children}
    </RealTimeFeedback>
  )
}

export function SearchButton({ 
  onSearch, 
  disabled = false,
  children = "Search",
  className = ""
}: {
  onSearch: () => Promise<boolean>
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onSearch}
      successMessage="Search completed"
      errorMessage="Search failed"
      loadingMessage="Searching..."
      disabled={disabled}
      className={`bg-purple-600 hover:bg-purple-700 ${className}`}
    >
      <Search className="h-4 w-4 mr-2" />
      {children}
    </RealTimeFeedback>
  )
}

export function FilterButton({ 
  onFilter, 
  disabled = false,
  children = "Filter",
  className = ""
}: {
  onFilter: () => Promise<boolean>
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onFilter}
      successMessage="Filters applied"
      errorMessage="Failed to apply filters"
      loadingMessage="Applying filters..."
      disabled={disabled}
      className={`bg-orange-600 hover:bg-orange-700 ${className}`}
    >
      <Filter className="h-4 w-4 mr-2" />
      {children}
    </RealTimeFeedback>
  )
}

export function WishlistButton({ 
  onToggleWishlist, 
  disabled = false,
  isInWishlist = false,
  children,
  className = ""
}: {
  onToggleWishlist: () => Promise<boolean>
  disabled?: boolean
  isInWishlist?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onToggleWishlist}
      successMessage={isInWishlist ? "Removed from wishlist" : "Added to wishlist"}
      errorMessage="Failed to update wishlist"
      loadingMessage="Updating wishlist..."
      disabled={disabled}
      className={`${isInWishlist ? "bg-red-600 hover:bg-red-700" : "bg-gray-600 hover:bg-gray-700"} ${className}`}
    >
      <Heart className={`h-4 w-4 mr-2 ${isInWishlist ? 'fill-current' : ''}`} />
      {children || (isInWishlist ? "Remove from Wishlist" : "Add to Wishlist")}
    </RealTimeFeedback>
  )
}

export function ShareButton({ 
  onShare, 
  disabled = false,
  children = "Share",
  className = ""
}: {
  onShare: () => Promise<boolean>
  disabled?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <RealTimeFeedback
      onAction={onShare}
      successMessage="Shared successfully!"
      errorMessage="Failed to share"
      loadingMessage="Sharing..."
      disabled={disabled}
      className={`bg-indigo-600 hover:bg-indigo-700 ${className}`}
    >
      <Share2 className="h-4 w-4 mr-2" />
      {children}
    </RealTimeFeedback>
  )
} 