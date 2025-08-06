"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Globe,
  Shield,
  Target,
  TrendingUp,
  Archive,
  CheckCircle,
  Clock,
  AlertCircle,
  Upload,
  Download,
  FileText,
  X
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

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
  createdAt: string
  updatedAt: string
  _count: {
    requests: number
  }
}

interface StrategicRequest {
  id: string
  name: string
  email: string
  phone?: string
  subject: string
  request: string
  status: string
  priority: string
  createdAt: string
  study?: {
    id: string
    title: string
    category: string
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

const statusColors = {
  DRAFT: "bg-gray-100 text-gray-800",
  PUBLISHED: "bg-green-100 text-green-800",
  ARCHIVED: "bg-red-100 text-red-800",
}

export default function StrategicStudiesManager() {
  const [studies, setStudies] = useState<StrategicStudy[]>([])
  const [requests, setRequests] = useState<StrategicRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStudy, setSelectedStudy] = useState<StrategicStudy | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("studies")
  const [uploadingPdf, setUploadingPdf] = useState<string | null>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState<{
    title: string
    description: string
    category: 'GEOPOLITICS' | 'CYBERSECURITY' | 'MILITARY_STRATEGY' | 'ECONOMIC_INTELLIGENCE'
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
    icon: string
    color: string
    content: string
    featured: boolean
  }>({
    title: "",
    description: "",
    category: "GEOPOLITICS",
    status: "DRAFT",
    icon: "",
    color: "",
    content: "",
    featured: false,
  })

  useEffect(() => {
    fetchStudies()
    fetchRequests()
  }, [])

  const fetchStudies = async () => {
    try {
      const response = await fetch('/api/strategic-studies')
      if (response.ok) {
        const data = await response.json()
        setStudies(data.studies)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch strategic studies",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch strategic studies",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchRequests = async () => {
    try {
      const response = await fetch('/api/strategic-requests')
      if (response.ok) {
        const data = await response.json()
        setRequests(data.requests)
      }
    } catch (error) {
      console.error('Failed to fetch requests:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = selectedStudy 
        ? `/api/strategic-studies/${selectedStudy.id}`
        : '/api/strategic-studies'
      
      const method = selectedStudy ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: `Strategic study ${selectedStudy ? 'updated' : 'created'} successfully`,
        })
        setIsDialogOpen(false)
        resetForm()
        fetchStudies()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to save strategic study",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save strategic study",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (study: StrategicStudy) => {
    setSelectedStudy(study)
    setFormData({
      title: study.title,
      description: study.description,
      category: study.category,
      status: study.status,
      icon: study.icon || "",
      color: study.color || "",
      content: study.content || "",
      featured: study.featured,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this strategic study?')) {
      return
    }

    try {
      const response = await fetch(`/api/strategic-studies/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Strategic study deleted successfully",
        })
        fetchStudies()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to delete strategic study",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete strategic study",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setSelectedStudy(null)
    setFormData({
      title: "",
      description: "",
      category: "GEOPOLITICS",
      status: "DRAFT",
      icon: "",
      color: "",
      content: "",
      featured: false,
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'in_progress':
        return <AlertCircle className="h-4 w-4 text-blue-500" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const handlePdfUpload = async (studyId: string, file: File) => {
    setUploadingPdf(studyId)
    
    try {
      const formData = new FormData()
      formData.append('pdf', file)

      const response = await fetch(`/api/strategic-studies/${studyId}/pdf`, {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "PDF uploaded successfully",
        })
        fetchStudies()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to upload PDF",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload PDF",
        variant: "destructive",
      })
    } finally {
      setUploadingPdf(null)
    }
  }

  const handlePdfDelete = async (studyId: string) => {
    if (!confirm('Are you sure you want to delete this PDF file?')) {
      return
    }

    try {
      const response = await fetch(`/api/strategic-studies/${studyId}/pdf`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "PDF deleted successfully",
        })
        fetchStudies()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error.error || "Failed to delete PDF",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete PDF",
        variant: "destructive",
      })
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

  if (loading && studies.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Strategic Studies Management</h2>
          <p className="text-gray-600">Manage strategic studies and client requests</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600">
              <Plus className="h-4 w-4 mr-2" />
              Add Study
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {selectedStudy ? 'Edit Strategic Study' : 'Create Strategic Study'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: any) => setFormData(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GEOPOLITICS">Geopolitics</SelectItem>
                      <SelectItem value="CYBERSECURITY">Cybersecurity</SelectItem>
                      <SelectItem value="MILITARY_STRATEGY">Military Strategy</SelectItem>
                      <SelectItem value="ECONOMIC_INTELLIGENCE">Economic Intelligence</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  required
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) => setFormData(prev => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DRAFT">Draft</SelectItem>
                      <SelectItem value="PUBLISHED">Published</SelectItem>
                      <SelectItem value="ARCHIVED">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
                  />
                  <Label htmlFor="featured">Featured</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="content">Content (Optional)</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  rows={5}
                  placeholder="Detailed content for this strategic study..."
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : selectedStudy ? 'Update' : 'Create'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="studies">Strategic Studies ({studies.length})</TabsTrigger>
          <TabsTrigger value="requests">Client Requests ({requests.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="studies" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studies.map((study) => {
              const IconComponent = categoryIcons[study.category]
              return (
                <Card key={study.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 bg-gradient-to-br ${categoryColors[study.category]} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg line-clamp-1">{study.title}</CardTitle>
                          <Badge variant="outline" className="text-xs mt-1">
                            {study.category.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        {study.featured && (
                          <Badge className="bg-yellow-100 text-yellow-800 text-xs">Featured</Badge>
                        )}
                        <Badge className={`text-xs ${statusColors[study.status]}`}>
                          {study.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{study.description}</p>
                    
                    {/* PDF Status */}
                    <div className="mb-4">
                      {study.pdfFileName ? (
                        <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-800 truncate max-w-32">
                              {study.pdfFileName}
                            </span>
                          </div>
                          <div className="flex space-x-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handlePdfDownload(study.pdfFilePath!, study.pdfFileName!)}
                              className="h-6 w-6 p-0 text-green-600 hover:text-green-700"
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handlePdfDelete(study.id)}
                              className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="relative">
                          <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                handlePdfUpload(study.id, file)
                              }
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            disabled={uploadingPdf === study.id}
                          />
                          <div className="flex items-center justify-center p-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors">
                            {uploadingPdf === study.id ? (
                              <div className="flex items-center space-x-2 text-blue-600">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                                <span className="text-sm">Uploading...</span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-2 text-gray-500">
                                <Upload className="h-4 w-4" />
                                <span className="text-sm">Upload PDF</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {study._count.requests} requests
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(study)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(study.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <div className="space-y-4">
            {requests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(request.status)}
                        <h3 className="font-semibold">{request.subject}</h3>
                        <Badge variant="outline" className="text-xs">
                          {request.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        From: <strong>{request.name}</strong> ({request.email})
                        {request.phone && ` • ${request.phone}`}
                      </p>
                      {request.study && (
                        <p className="text-sm text-blue-600 mb-2">
                          Related to: {request.study.title}
                        </p>
                      )}
                      <p className="text-sm text-gray-700 line-clamp-2">{request.request}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                      <Badge className={`text-xs mt-1 ${
                        request.status === 'completed' ? 'bg-green-100 text-green-800' :
                        request.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {request.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}