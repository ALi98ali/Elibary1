"use client"
import React, { createContext, useContext, useState, ReactNode } from "react"
import { toast } from "@/hooks/use-toast"
import { CheckCircle, XCircle, AlertCircle, Info, Loader2 } from "lucide-react"

interface Toast {
  message: string
  type?: "success" | "error" | "warning" | "info" | "loading"
  title?: string
  duration?: number
}

interface ToastContextType {
  showToast: (toast: Toast) => void
  showSuccess: (message: string, title?: string) => void
  showError: (message: string, title?: string) => void
  showWarning: (message: string, title?: string) => void
  showInfo: (message: string, title?: string) => void
  showLoading: (message: string, title?: string) => void
  dismissAll: () => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [loadingToasts, setLoadingToasts] = useState<Set<string>>(new Set())

  const showToast = (toastData: Toast) => {
    const { message, type = "info", title, duration = 4000 } = toastData

    const getIcon = () => {
      switch (type) {
        case "success":
          return <CheckCircle className="h-4 w-4 text-green-500" />
        case "error":
          return <XCircle className="h-4 w-4 text-red-500" />
        case "warning":
          return <AlertCircle className="h-4 w-4 text-yellow-500" />
        case "loading":
          return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
        default:
          return <Info className="h-4 w-4 text-blue-500" />
      }
    }

    const getVariant = () => {
      switch (type) {
        case "success":
          return "default"
        case "error":
          return "destructive"
        case "warning":
          return "default"
        case "loading":
          return "default"
        default:
          return "default"
      }
    }

    const toastId = toast({
      title: title || (type === "success" ? "Success" : type === "error" ? "Error" : type === "warning" ? "Warning" : type === "loading" ? "Loading" : "Info"),
      description: message,
      variant: getVariant(),
      duration: type === "loading" ? undefined : duration,
      action: type === "loading" ? undefined : undefined,
    })

    if (type === "loading") {
      setLoadingToasts(prev => new Set(prev).add(toastId.id))
    }

    return toastId
  }

  const showSuccess = (message: string, title?: string) => {
    showToast({ message, type: "success", title })
  }

  const showError = (message: string, title?: string) => {
    showToast({ message, type: "error", title })
  }

  const showWarning = (message: string, title?: string) => {
    showToast({ message, type: "warning", title })
  }

  const showInfo = (message: string, title?: string) => {
    showToast({ message, type: "info", title })
  }

  const showLoading = (message: string, title?: string) => {
    return showToast({ message, type: "loading", title })
  }

  const dismissAll = () => {
    // This would need to be implemented with the toast system
    // For now, we'll just clear loading toasts
    setLoadingToasts(new Set())
  }

  return (
    <ToastContext.Provider value={{ 
      showToast, 
      showSuccess, 
      showError, 
      showWarning, 
      showInfo, 
      showLoading,
      dismissAll
    }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error("useToast must be used within ToastProvider")
  return context
}
