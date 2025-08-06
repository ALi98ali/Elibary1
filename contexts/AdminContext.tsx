"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AdminUser {
  id: string
  name: string
  email: string
  role: "admin" | "super_admin"
}

interface AdminContextType {
  adminUser: AdminUser | null
  adminLogin: (email: string, password: string) => Promise<boolean>
  adminLogout: () => void
  isAdminAuthenticated: boolean
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null)

  useEffect(() => {
    // Check for stored admin session
    const storedAdmin = localStorage.getItem("adminUser")
    if (storedAdmin) {
      setAdminUser(JSON.parse(storedAdmin))
    }
  }, [])

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    // Mock admin login - in real app, this would call an API
    if (email === "admin@mydadslibrary.com" && password === "admin123") {
      const mockAdmin = {
        id: "admin1",
        name: "Library Administrator",
        email: email,
        role: "admin" as const,
      }
      setAdminUser(mockAdmin)
      localStorage.setItem("adminUser", JSON.stringify(mockAdmin))
      return true
    }
    return false
  }

  const adminLogout = () => {
    setAdminUser(null)
    localStorage.removeItem("adminUser")
  }

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        adminLogin,
        adminLogout,
        isAdminAuthenticated: !!adminUser,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
