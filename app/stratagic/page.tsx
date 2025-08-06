"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Globe,
  Target,
  TrendingUp,
  Mail,
  Phone,
  User,
  FileText,
  MessageSquare,
  CheckCircle,
  MapPin,
  Zap,
  BarChart3,
  Crosshair,
  Download,
  Eye,
} from "lucide-react"

interface StrategicStudy {
  id: string
  title: string
  description: string
  category: 'GEOPOLITICS' | 'CYBERSECURITY' | 'MILITARY_STRATEGY' | 'ECONOMIC_INTELLIGENCE'
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  icon?: string
  color?: string
  content?: string
  pdfFileName?: string
  pdfFilePath?: string
  pdfFileSize?: number
  featured: boolean
  _count: {
    requests: number
  }
}

export default function StrategicStudiesPage() {
  const { t } = useLanguage()
  const [studies, setStudies] = useState<StrategicStudy[]>([])
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    request: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [studiesLoading, setStudiesLoading] = useState(true)

  useEffect(() => {
    fetchPublishedStudies()
  }, [])

  const fetchPublishedStudies = async () => {
    try {
      const response = await fetch('/api/strategic-studies?status=PUBLISHED')
      if (response.ok) {
        const data = await response.json()
        setStudies(data.studies)
      }
    } catch (error) {
      console.error('Failed to fetch strategic studies:', error)
    } finally {
      setStudiesLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/strategic-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        // Reset form after showing thank you message
        setTimeout(() => {
          setFormData({ name: "", email: "", phone: "", subject: "", request: "" })
          setSubmitted(false)
        }, 5000)
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to submit request')
      }
    } catch (error) {
      alert('Failed to submit request')
    } finally {
      setLoading(false)
    }
  }

  const categoryIcons = {
    GEOPOLITICS: Globe,
    CYBERSECURITY: Shield,
    MILITARY_STRATEGY: Target,
    ECONOMIC_INTELLIGENCE: TrendingUp,
  }

  const categoryColors = {
    GEOPOLITICS: "from-blue-500 to-indigo-600",
    CYBERSECURITY: "from-emerald-500 to-teal-600",
    MILITARY_STRATEGY: "from-purple-500 to-pink-600",
    ECONOMIC_INTELLIGENCE: "from-amber-500 to-orange-600",
  }

  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'GEOPOLITICS':
        return 'Geopolitics'
      case 'CYBERSECURITY':
        return 'Cybersecurity'
      case 'MILITARY_STRATEGY':
        return 'Military Strategy'
      case 'ECONOMIC_INTELLIGENCE':
        return 'Economic Intelligence'
      default:
        return category
    }
  }

  const handlePdfDownload = (pdfFilePath: string, fileName: string) => {
    const link = document.createElement('a')
    link.href = `/strategic-studies/${pdfFilePath}`
    link.download = fileName
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handlePdfView = (pdfFilePath: string) => {
    window.open(`/strategic-studies/${pdfFilePath}`, '_blank')
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return ''
    const mb = bytes / (1024 * 1024)
    return `${mb.toFixed(1)} MB`
  }

  const specializations = [
    {
      icon: Globe,
      title: t("strategic.specialization.geopolitical"),
      description: t("strategic.specialization.geopolitical.desc"),
    },
    {
      icon: Crosshair,
      title: t("strategic.specialization.military"),
      description: t("strategic.specialization.military.desc"),
    },
    {
      icon: Shield,
      title: t("strategic.specialization.cyber"),
      description: t("strategic.specialization.cyber.desc"),
    },
    {
      icon: BarChart3,
      title: t("strategic.specialization.economic"),
      description: t("strategic.specialization.economic.desc"),
    },
  ]

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-2xl bg-white/90 backdrop-blur-sm shadow-2xl border-0">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Submitted Successfully</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{t("strategic.thank.you")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setSubmitted(false)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Submit Another Request
              </Button>
              <Button variant="outline" onClick={() => (window.location.href = "/")} className="bg-transparent">
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900">
          <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-500"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
            <Shield className="h-4 w-4 text-blue-300" />
            <span className="text-sm font-medium">Professional Analysis</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
            {t("strategic.title")}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto leading-relaxed">
            {t("strategic.subtitle")}
          </p>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-12">{t("strategic.description")}</p>

            {/* Specializations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specializations.map((spec, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-blue-50 hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <spec.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{spec.title}</h3>
                  <p className="text-sm text-gray-600">{spec.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t("strategic.our.cases")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("strategic.cases.subtitle")}</p>
          </div>

          {studiesLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {studies.filter(study => study.featured).map((study) => {
                const IconComponent = categoryIcons[study.category]
                return (
                  <Card
                    key={study.id}
                    className="group bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border-0 overflow-hidden"
                  >
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`w-14 h-14 bg-gradient-to-br ${categoryColors[study.category]} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        >
                          <IconComponent className="h-7 w-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <Badge variant="outline" className="mb-3 text-xs">
                            {getCategoryDisplayName(study.category)}
                          </Badge>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                            {study.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{study.description}</p>
                      
                      {/* PDF Download Section */}
                      {study.pdfFileName && study.pdfFilePath && (
                        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                <FileText className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <p className="font-medium text-blue-900">Study Report Available</p>
                                <p className="text-sm text-blue-700">
                                  {study.pdfFileName} {study.pdfFileSize && `(${formatFileSize(study.pdfFileSize)})`}
                                </p>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handlePdfView(study.pdfFilePath!)}
                                className="bg-white hover:bg-blue-50 border-blue-300 text-blue-700"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handlePdfDownload(study.pdfFilePath!, study.pdfFileName!)}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {study._count.requests > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <p className="text-sm text-gray-500">
                            {study._count.requests} client{study._count.requests !== 1 ? 's' : ''} served
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
              {studies.filter(study => study.featured).length === 0 && !studiesLoading && (
                <div className="col-span-2 text-center py-12">
                  <p className="text-gray-500">No featured strategic studies available at the moment.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t("strategic.contact.form")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t("strategic.contact.subtitle")}</p>
          </div>

          <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
            <CardContent className="p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-gray-700 font-medium flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {t("strategic.name")}
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                      className="bg-white/70 border-gray-200 mt-2"
                      placeholder={t("strategic.placeholder.fullname")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {t("strategic.email")}
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                      className="bg-white/70 border-gray-200 mt-2"
                      placeholder={t("strategic.placeholder.email")}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="text-gray-700 font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {t("strategic.phone")}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      required
                      className="bg-white/70 border-gray-200 mt-2"
                      placeholder={t("strategic.placeholder.phone")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-gray-700 font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      {t("strategic.subject")}
                    </Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                      required
                      className="bg-white/70 border-gray-200 mt-2"
                      placeholder={t("strategic.placeholder.subject")}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="request" className="text-gray-700 font-medium flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    {t("strategic.request")}
                  </Label>
                  <Textarea
                    id="request"
                    rows={6}
                    value={formData.request}
                    onChange={(e) => setFormData((prev) => ({ ...prev, request: e.target.value }))}
                    required
                    className="bg-white/70 border-gray-200 mt-2"
                    placeholder={t("strategic.request.placeholder")}
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-4 text-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Zap className="h-5 w-5 mr-2 animate-spin" />
                        {t("strategic.submitting")}
                      </>
                    ) : (
                      <>
                        <Mail className="h-5 w-5 mr-2" />
                        {t("strategic.submit")}
                      </>
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {t("strategic.response.timeline")}
                </h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                  {t("strategic.response.timeline.desc")}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
