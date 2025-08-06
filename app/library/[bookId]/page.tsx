"use client"
import { useState, useEffect, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

  const { bookId } = useParams()
  // TODO: Replace with Clerk's useUser if needed
  const router = useRouter()
  const [numPages, setNumPages] = useState(0)
  const [pageNumber, setPageNumber] = useState(1)
  type Highlight = { page: number; text: string }
  type Note = { page: number; text: string }
  const [highlights, setHighlights] = useState<Highlight[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [bookUrl, setBookUrl] = useState("")
  const [content, setContent] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch book file URL and user data from API
    fetch(`/api/books/${bookId}/file`).then(res => res.json()).then(data => setBookUrl(data.url))
    fetch(`/api/books/${bookId}/highlights?userId=${user?.id}`).then(res => res.json()).then(data => setHighlights(data))
    fetch(`/api/books/${bookId}/notes?userId=${user?.id}`).then(res => res.json()).then(data => setNotes(data))
    fetch(`/api/books/${bookId}/progress?userId=${user?.id}`).then(res => res.json()).then(data => setPageNumber(data.page || 1))
    fetch(`/api/books/${bookId}/content`).then(res => res.json()).then(data => { setContent(data.pages); setNumPages(data.pages.length); setLoading(false) })
  }, [bookId, user?.id])

  const handlePageChange = (newPage: number) => {
    setPageNumber(newPage)
    fetch(`/api/books/${bookId}/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user?.id, page: newPage }),
    })
  }

  const handleHighlight = () => {
    const selection = window.getSelection()?.toString()
    if (selection) {
      setHighlights([...highlights, { page: pageNumber, text: selection }])
      fetch(`/api/books/${bookId}/highlights`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, page: pageNumber, text: selection }),
      })
    }
  }

  if (!user) {
    router.push("/login")
    return null
  }

  if (loading) {
    return <div className="py-12 text-center text-lg">Loading book...</div>
  }

  return (
    <div className="flex">
      {/* Sidebar for notes/highlights can be added here */}
      <div className="flex-1 p-8">
        <Progress value={(pageNumber / numPages) * 100} className="mb-4" />
        <div className="border p-4 rounded bg-white min-h-[300px]" onMouseUp={handleHighlight}>
          {content[pageNumber - 1]}
        </div>
        <div className="flex justify-between mt-4">
          <Button onClick={() => handlePageChange(pageNumber - 1)} disabled={pageNumber === 1}>Previous</Button>
          <span>Page {pageNumber} / {numPages}</span>
          <Button onClick={() => handlePageChange(pageNumber + 1)} disabled={pageNumber === numPages}>Next</Button>
        </div>
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Highlights</h2>
          <ul>
            {highlights.filter(h => h.page === pageNumber).map((h, i) => (
              <li key={i} className="bg-yellow-100 p-2 rounded mb-1">{h.text}</li>
            ))}
          </ul>
        </div>
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Notes</h2>
          <ul>
            {notes.filter(n => n.page === pageNumber).map((n, i) => (
              <li key={i} className="bg-blue-100 p-2 rounded mb-1">{n.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
