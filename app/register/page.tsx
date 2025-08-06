"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SignUp } from "@clerk/nextjs"


export default function RegisterPage() {
  const { t } = useLanguage()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md bg-white/80 backdrop-blur-sm shadow-2xl border-0">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t("auth.signup")}
          </CardTitle>
          <CardDescription className="text-gray-600">{t("auth.join")}</CardDescription>
        </CardHeader>
        <CardContent>
          <SignUp routing="path" path="/register" />
        </CardContent>
      </Card>
    </div>
  )
}
