export interface Book {
  id: string
  title: string
  author: string
  description: string
  price: number
  category: string
  format: "eBook" // Only eBook format for e-library
  image: string
  featured?: boolean
  stock: number
  releaseStatus: "available" | "coming-soon"
  releaseDate?: string // For coming soon books
  preOrder?: boolean // Allow pre-orders for coming soon books
}

export const categories = ["History", "Memoir", "Religion", "Biography", "Philosophy", "Literature", "Coming Soon"]

export const mockBooks: Book[] = [
  {
    id: "1",
    title: "The Greatest Generation",
    author: "Tom Brokaw",
    description: "A tribute to the men and women who came of age during the Great Depression and World War II.",
    price: 24.99,
    category: "History",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    featured: true,
    stock: 999, // Digital copies have unlimited stock
    releaseStatus: "available",
  },
  {
    id: "2",
    title: "Mere Christianity",
    author: "C.S. Lewis",
    description: "A theological book that presents a rational basis for the Christian faith.",
    price: 19.99,
    category: "Religion",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    featured: true,
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "3",
    title: "Long Walk to Freedom",
    author: "Nelson Mandela",
    description: "The autobiography of Nelson Mandela, detailing his journey from rural boy to president.",
    price: 29.99,
    category: "Memoir",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    featured: true,
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "4",
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    description: "The writings of Anne Frank while she was in hiding during the Holocaust.",
    price: 16.99,
    category: "Biography",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    featured: true,
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "5",
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    description: "A Holocaust survivor's account of his experiences and his psychological method.",
    price: 22.99,
    category: "Philosophy",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "6",
    title: "The Chronicles of Narnia",
    author: "C.S. Lewis",
    description: "A series of seven fantasy novels that have become classics of children's literature.",
    price: 34.99,
    category: "Literature",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "7",
    title: "Band of Brothers",
    author: "Stephen Ambrose",
    description: "The story of Easy Company, 506th Regiment of the 101st Airborne Division.",
    price: 26.99,
    category: "History",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    stock: 999,
    releaseStatus: "available",
  },
  {
    id: "8",
    title: "The Purpose Driven Life",
    author: "Rick Warren",
    description: "A Christian book that discusses God's five purposes for human life on Earth.",
    price: 18.99,
    category: "Religion",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300",
    stock: 999,
    releaseStatus: "available",
  },
  // Coming Soon Books
  {
    id: "9",
    title: "Digital Wisdom: A Modern Guide",
    author: "Dr. Sarah Mitchell",
    description: "Exploring how technology and traditional wisdom can coexist in our modern world.",
    price: 27.99,
    category: "Coming Soon",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300&text=Coming+Soon",
    featured: true,
    stock: 999,
    releaseStatus: "coming-soon",
    releaseDate: "2024-03-15",
    preOrder: true,
  },
  {
    id: "10",
    title: "The Art of Mindful Leadership",
    author: "Michael Chen",
    description: "A comprehensive guide to leading with mindfulness and emotional intelligence.",
    price: 24.99,
    category: "Coming Soon",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300&text=Coming+Soon",
    stock: 999,
    releaseStatus: "coming-soon",
    releaseDate: "2024-04-01",
    preOrder: true,
  },
  {
    id: "11",
    title: "Stories from the Heart",
    author: "Elena Rodriguez",
    description: "A collection of inspiring personal stories about overcoming life's challenges.",
    price: 21.99,
    category: "Coming Soon",
    format: "eBook",
    image: "/placeholder.svg?height=400&width=300&text=Coming+Soon",
    stock: 999,
    releaseStatus: "coming-soon",
    releaseDate: "2024-04-20",
    preOrder: false,
  },
]

export const testimonials = [
  {
    id: "1",
    name: "testimonial.sarah",
    text: "testimonial.1",
    rating: 5,
  },
  {
    id: "2",
    name: "testimonial.michael",
    text: "testimonial.2",
    rating: 5,
  },
  {
    id: "3",
    name: "testimonial.emily",
    text: "testimonial.3",
    rating: 4,
  },
]
