"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "ar"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.books": "Digital Library",
    "nav.strategic": "Strategic Studies",
    "nav.contact": "Contact",
    "nav.login": "Sign In",
    "nav.register": "Join Library",
    "nav.logout": "Sign Out",
    "nav.dashboard": "My Library",
    "nav.cart": "Reading List",

    // Home Page
    "home.title": "My Dad's Digital Library",
    "home.subtitle": "Discover timeless wisdom through our curated collection of digital books",
    "home.browse": "Explore Collection",
    "home.featured": "Featured Reads",
    "home.featured.subtitle": "Handpicked digital books from our collection of inspiring reads",
    "home.categories": "Browse by Genre",
    "home.categories.subtitle": "Find digital books that match your interests",
    "home.about.title": "About the Digital Curator",
    "home.about.text1":
      "Welcome to my personal digital collection! Over the past 40 years, I've carefully curated these digital books through travels, recommendations, and countless hours of reading. Each eBook in this library has touched my life in some way.",
    "home.about.text2":
      "From historical accounts that shaped my understanding of the world to memoirs that inspired personal growth, these digital books represent a lifetime of learning and discovery.",
    "home.about.text3": "I hope you find as much joy and wisdom in these digital pages as I have.",
    "home.testimonials": "Reader Reviews",
    "home.testimonials.subtitle": "What our digital library members say",
    "home.why.choose": "Why Choose Our Digital Library?",
    "home.why.subtitle": "Experience the future of reading with our premium digital collection",

    // Books Page
    "books.title": "Digital Collection",
    "books.subtitle": "Browse our complete digital library of carefully selected eBooks",
    "books.search": "Search digital books or authors...",
    "books.all.categories": "All Genres",
    "books.clear.filters": "Clear Filters",
    "books.showing": "Showing",
    "books.of": "of",
    "books.books": "digital books",
    "books.no.results": "No digital books found matching your criteria.",
    "books.previous": "Previous",
    "books.next": "Next",

    // Book Detail
    "book.add.cart": "Add to Library",
    "book.read.now": "Start Reading",
    "book.description": "About This Book",
    "book.format": "Digital Format",
    "book.not.found": "Book Not Found",
    "book.not.found.text": "The digital book you're looking for doesn't exist.",
    "book.stars": "stars",
    "book.out.of": "out of",
    "book.rating": "rating",

    // Cart
    "cart.title": "My Reading List",
    "cart.empty": "Your reading list is empty",
    "cart.empty.text": "Add some digital books to get started!",
    "cart.clear": "Clear List",
    "cart.checkout": "Complete Purchase",
    "cart.continue": "Continue Browsing",
    "cart.total": "Total:",
    "cart.remove": "Remove",
    "cart.quantity": "Quantity",

    // Auth
    "auth.signin": "Sign In to Library",
    "auth.signup": "Join Digital Library",
    "auth.welcome": "Welcome back to My Dad's Digital Library",
    "auth.join": "Join our digital reading community today",
    "auth.name": "Full Name",
    "auth.email": "Email Address",
    "auth.password": "Password",
    "auth.confirm.password": "Confirm Password",
    "auth.signin.button": "Enter Library",
    "auth.signup.button": "Join Library",
    "auth.no.account": "New to our library?",
    "auth.have.account": "Already a member?",
    "auth.signin.here": "Sign in here",
    "auth.signup.here": "Join here",
    "auth.signing.in": "Signing in...",
    "auth.creating.account": "Creating account...",
    "auth.enter.name": "Enter your full name",
    "auth.enter.email": "Enter your email",
    "auth.enter.password": "Enter your password",
    "auth.create.password": "Create a password",
    "auth.confirm.your.password": "Confirm your password",

    // Dashboard
    "dashboard.welcome": "Welcome to your library",
    "dashboard.subtitle": "Manage your digital collection and reading progress",
    "dashboard.total.orders": "Books Purchased",
    "dashboard.ebooks.available": "Books in Library",
    "dashboard.member.since": "Member Since",
    "dashboard.recent.orders": "Recent Purchases",
    "dashboard.your.ebooks": "My Digital Books",
    "dashboard.download": "Download",
    "dashboard.account.settings": "Account Settings",
    "dashboard.name": "Name",
    "dashboard.email": "Email",
    "dashboard.signout": "Sign Out",
    "dashboard.order": "Order",
    "dashboard.date": "Date",
    "dashboard.status": "Status",
    "dashboard.delivered": "Delivered",
    "dashboard.processing": "Processing",
    "dashboard.january": "January",

    // Contact
    "contact.title": "Get in Touch",
    "contact.subtitle": "Have questions about our digital library? We're here to help you on your reading journey.",
    "contact.send.message": "Send us a Message",
    "contact.name": "Name",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.get.in.touch": "Contact Information",
    "contact.phone": "Phone",
    "contact.address": "Address",
    "contact.hours": "Support Hours",
    "contact.faq": "Frequently Asked Questions",
    "contact.shipping.question": "How long does shipping take?",
    "contact.shipping.answer":
      "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 day delivery.",
    "contact.return.question": "Can I return a book?",
    "contact.return.answer":
      "Yes! We offer 30-day returns for physical books in original condition. eBooks are non-returnable.",
    "contact.download.question": "How do I download my eBooks?",
    "contact.download.answer":
      "After purchase, you can download your eBooks from your dashboard. You'll also receive download links via email.",
    "contact.monday.friday": "Monday - Friday: 9:00 AM - 6:00 PM",
    "contact.saturday": "Saturday: 10:00 AM - 4:00 PM",
    "contact.sunday": "Sunday: Closed",
    "contact.library.street": "123 Library Street",
    "contact.booktown": "Booktown, BT 12345",
    "contact.thank.you": "Thank you for your message! We'll get back to you soon.",

    // Checkout
    "checkout.title": "Checkout",
    "checkout.shipping": "Shipping Information",
    "checkout.payment": "Payment Information",
    "checkout.order.summary": "Order Summary",
    "checkout.first.name": "First Name",
    "checkout.last.name": "Last Name",
    "checkout.address": "Address",
    "checkout.city": "City",
    "checkout.state": "State",
    "checkout.zip": "ZIP Code",
    "checkout.card.name": "Name on Card",
    "checkout.card.number": "Card Number",
    "checkout.expiry": "Expiry Date",
    "checkout.cvv": "CVV",
    "checkout.subtotal": "Subtotal",
    "checkout.shipping.cost": "Shipping",
    "checkout.tax": "Tax",
    "checkout.free": "Free",
    "checkout.place.order": "Place Order",
    "checkout.processing": "Processing...",

    // Order Confirmation
    "order.confirmed": "Order Confirmed!",
    "order.thank.you": "Thank you for your purchase from My Dad's Library",
    "order.details": "Order Details",
    "order.id": "Order ID",
    "order.date": "Order Date",
    "order.status": "Status",
    "order.confirmed.status": "Confirmed",
    "order.whats.next": "What's Next?",
    "order.email.confirmation": "• You'll receive an email confirmation shortly",
    "order.physical.shipping": "• Physical books will be shipped within 2-3 business days",
    "order.ebooks.available": "• eBooks are available for download immediately",
    "order.track.dashboard": "• Track your order in your dashboard",
    "order.view.downloads": "View Downloads",
    "order.back.home": "Back to Home",

    // Common
    "common.view.details": "View Details",
    "common.view.all": "View All Books",
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.success": "Success",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.by": "by",
    "common.price": "Price",
    "common.category": "Genre",
    "common.format": "Digital Format",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.sort": "Sort",
    "common.apply": "Apply",
    "common.reset": "Reset",

    // Login Modal
    "modal.login.required": "Please sign in to continue",
    "modal.login.cart": "Please sign in to add books to your reading list.",
    "modal.login.read": "Please sign in to start reading this book.",
    "modal.login.checkout": "Please sign in to complete your purchase.",
    "modal.create.account": "Create Account",
    "modal.sign.in": "Sign In",
    "modal.already.member": "Already have an account? Sign in",
    "modal.new.member": "Don't have an account? Sign up",

    // E-Library
    "elibrary.digital.only": "Premium Digital Library",
    "elibrary.instant.download": "Instant Access",
    "elibrary.unlimited.access": "Lifetime Access",
    "elibrary.cloud.access": "Read Anywhere",
    "elibrary.no.shipping": "Instant Digital Delivery",
    "elibrary.multi.device": "Multi-Device",
    "elibrary.available.immediately": "Available immediately",
    "elibrary.yours.forever": "Yours forever",
    "elibrary.sync.devices": "Sync across devices",
    "elibrary.phone.tablet.computer": "Phone, tablet, computer",
    "elibrary.premium.digital": "Premium Digital eBook",
    "elibrary.lifetime.ownership": "Lifetime ownership",
    "elibrary.instant.download.desc": "Instant download",

    // Coming Soon / Upcoming
    "book.coming.soon": "Coming Soon",
    "book.pre.order": "Pre-Order",
    "book.release.date": "Available",
    "book.notify.me": "Notify Me",
    "book.available.soon": "Available Soon",
    "category.coming.soon": "Upcoming Releases",
    "upcoming.releases": "Upcoming Releases",
    "upcoming.subtitle": "Exciting new additions to our digital collection",
    "upcoming.new.arrivals": "New Arrivals",

    // Footer
    "footer.quick.links": "Quick Links",
    "footer.categories": "Categories",
    "footer.about": "About",
    "footer.history": "History",
    "footer.memoir": "Memoir",
    "footer.religion": "Religion",
    "footer.biography": "Biography",
    "footer.all.rights": "All rights reserved",

    // Testimonials
    "testimonial.1": "Amazing collection of books! The quality is exceptional and delivery was fast.",
    "testimonial.2": "Found some rare titles here that I couldn't find anywhere else. Highly recommended!",
    "testimonial.3": "Great customer service and the eBook downloads work perfectly.",
    "testimonial.sarah": "Sarah Johnson",
    "testimonial.michael": "Michael Chen",
    "testimonial.emily": "Emily Davis",

    // Categories
    "category.history": "History",
    "category.memoir": "Memoir",
    "category.religion": "Religion",
    "category.biography": "Biography",
    "category.philosophy": "Philosophy",
    "category.literature": "Literature",

    // Misc
    digital: "Digital",
    ebook: "eBook",
    "please.wait": "Please wait...",
    "enter.library": "Enter Library",
    "join.library": "Join Library",
    "start.reading": "Start reading immediately after purchase. No waiting, no delays.",
    "read.anywhere": "Access your library from any device, anywhere in the world.",
    "own.forever": "Own your books forever. No subscriptions, no expiration dates.",
    // Strategic Studies Page
    "strategic.title": "Strategic Studies & Analysis",
    "strategic.subtitle": "Expert research, analysis, and consulting for complex global challenges.",
    "strategic.description": "Our team provides in-depth studies and actionable insights in geopolitics, military strategy, cybersecurity, and economic intelligence.",
    "strategic.case1.title": "Geopolitical Risk Assessment",
    "strategic.case1.description": "Comprehensive analysis of regional power dynamics and international relations.",
    "strategic.case2.title": "Cybersecurity Threats",
    "strategic.case2.description": "Digital defense strategies and threat assessment for organizations and governments.",
    "strategic.case3.title": "Economic Intelligence",
    "strategic.case3.description": "Market analysis, forecasting, and economic impact studies.",
    "strategic.case4.title": "Military Strategy & Planning",
    "strategic.case4.description": "Defense planning and strategic military operations for national security.",
    "strategic.our.cases": "Our Case Studies",
    "strategic.cases.subtitle": "Explore our recent strategic research and consulting projects.",
    "strategic.contact.form": "Contact Strategic Studies Team",
    "strategic.contact.subtitle": "Submit your request for analysis or consulting. Our experts will respond within 24-48 hours.",
    "strategic.name": "Full Name",
    "strategic.email": "Email Address",
    "strategic.phone": "Phone Number",
    "strategic.subject": "Subject",
    "strategic.request": "Request Details",
    "strategic.request.placeholder": "Describe your strategic analysis or consulting needs...",
    "strategic.placeholder.fullname": "Enter your full name",
    "strategic.placeholder.email": "Enter your email address",
    "strategic.placeholder.phone": "Enter your phone number",
    "strategic.placeholder.subject": "Brief subject of your request",
    "strategic.response.timeline": "Response Timeline",
    "strategic.response.timeline.desc": "Our strategic studies team reviews all requests carefully. You can expect an initial response within 24-48 hours, with detailed analysis proposals provided within 3-5 business days depending on the complexity of your request.",
    // Strategic Studies Specializations
    "strategic.specialization.economic": "Economic Intelligence",
    "strategic.specialization.economic.desc": "Market analysis and economic forecasting",
    "strategic.specialization.cyber": "Cybersecurity",
    "strategic.specialization.cyber.desc": "Threat assessment and digital defense strategies",
    "strategic.specialization.military": "Military Strategy",
    "strategic.specialization.military.desc": "Defense planning and strategic military operations",
    "strategic.specialization.geopolitical": "Geopolitical Analysis",
    "strategic.specialization.geopolitical.desc": "Regional power dynamics and international relations",
    "strategic.category.cyber": "Cybersecurity",
    "strategic.category.geopolitical": "Geopolitics",
    "strategic.category.military": "Military Strategy",
    "strategic.category.economic": "Economic Intelligence",
    "strategic.submit": "Submit Request",
    "strategic.submitting": "Submitting...",
    "strategic.thank.you": "Thank you for your request! Our team will contact you soon.",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.books": "المكتبة الرقمية",
    "nav.strategic": "الدراسات الاستراتيجية",
    "nav.contact": "اتصل بنا",
    "nav.login": "تسجيل الدخول",
    "nav.register": "انضم للمكتبة",
    "nav.logout": "تسجيل الخروج",
    "nav.dashboard": "مكتبتي",
    "nav.cart": "قائمة القراءة",

    // Home Page
    "home.title": "مكتبة والدي الرقمية",
    "home.subtitle": "اكتشف الحكمة الخالدة من خلال مجموعتنا المختارة من الكتب الرقمية",
    "home.browse": "استكشف المجموعة",
    "home.featured": "القراءات المميزة",
    "home.featured.subtitle": "كتب رقمية مختارة بعناية من مجموعتنا الملهمة",
    "home.categories": "تصفح حسب النوع",
    "home.categories.subtitle": "ابحث عن الكتب الرقمية التي تناسب اهتماماتك",
    "home.about.title": "عن القيّم الرقمي",
    "home.about.text1":
      "مرحباً بكم في مجموعتي الرقمية الشخصية! على مدى الأربعين عاماً الماضية، قمت بتنسيق هذه الكتب الرقمية بعناية من خلال الرحلات والتوصيات وساعات لا تحصى من القراءة. كل كتاب إلكتروني في هذه المكتبة لمس حياتي بطريقة ما.",
    "home.about.text2":
      "من الروايات التاريخية التي شكلت فهمي للعالم إلى المذكرات التي ألهمت النمو الشخصي، تمثل هذه الكتب الرقمية حياة من التعلم والاكتشاف.",
    "home.about.text3": "أتمنى أن تجدوا في هذه الصفحات الرقمية نفس الفرح والحكمة التي وجدتها.",
    "home.testimonials": "مراجعات القراء",
    "home.testimonials.subtitle": "ماذا يقول أعضاء مكتبتنا الرقمية",
    "home.why.choose": "لماذا تختار مكتبتنا الرقمية؟",
    "home.why.subtitle": "اختبر مستقبل القراءة مع مجموعتنا الرقمية المتميزة",

    // Books Page
    "books.title": "المجموعة الرقمية",
    "books.subtitle": "تصفح مكتبتنا الرقمية الكاملة من الكتب الإلكترونية المختارة بعناية",
    "books.search": "البحث في الكتب الرقمية أو المؤلفين...",
    "books.all.categories": "جميع الأنواع",
    "books.clear.filters": "مسح المرشحات",
    "books.showing": "عرض",
    "books.of": "من",
    "books.books": "كتاب رقمي",
    "books.no.results": "لم يتم العثور على كتب رقمية تطابق معاييرك.",
    "books.previous": "السابق",
    "books.next": "التالي",

    // Book Detail
    "book.add.cart": "أضف إلى المكتبة",
    "book.read.now": "ابدأ القراءة",
    "book.description": "عن هذا الكتاب",
    "book.format": "الصيغة الرقمية",
    "book.not.found": "الكتاب غير موجود",
    "book.not.found.text": "الكتاب الرقمي الذي تبحث عنه غير موجود.",
    "book.stars": "نجوم",
    "book.out.of": "من أصل",
    "book.rating": "تقييم",

    // Cart
    "cart.title": "قائمة القراءة الخاصة بي",
    "cart.empty": "قائمة القراءة فارغة",
    "cart.empty.text": "أضف بعض الكتب الرقمية للبدء!",
    "cart.clear": "مسح القائمة",
    "cart.checkout": "إتمام الشراء",
    "cart.continue": "متابعة التصفح",
    "cart.total": "المجموع:",
    "cart.remove": "إزالة",
    "cart.quantity": "الكمية",

    // Auth
    "auth.signin": "تسجيل الدخول للمكتبة",
    "auth.signup": "انضم للمكتبة الرقمية",
    "auth.welcome": "مرحباً بعودتك إلى مكتبة والدي الرقمية",
    "auth.join": "انضم إلى مجتمع القراءة الرقمي اليوم",
    "auth.name": "الاسم الكامل",
    "auth.email": "عنوان البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.confirm.password": "تأكيد كلمة المرور",
    "auth.signin.button": "دخول المكتبة",
    "auth.signup.button": "انضم للمكتبة",
    "auth.no.account": "جديد في مكتبتنا؟",
    "auth.have.account": "عضو بالفعل؟",
    "auth.signin.here": "سجل الدخول هنا",
    "auth.signup.here": "انضم هنا",
    "auth.signing.in": "جاري تسجيل الدخول...",
    "auth.creating.account": "جاري إنشاء الحساب...",
    "auth.enter.name": "أدخل اسمك الكامل",
    "auth.enter.email": "أدخل بريدك الإلكتروني",
    "auth.enter.password": "أدخل كلمة المرور",
    "auth.create.password": "أنشئ كلمة مرور",
    "auth.confirm.your.password": "أكد كلمة المرور",

    // Dashboard
    "dashboard.welcome": "مرحباً بك في مكتبتك",
    "dashboard.subtitle": "إدارة مجموعتك الرقمية وتقدم القراءة",
    "dashboard.total.orders": "الكتب المشتراة",
    "dashboard.ebooks.available": "الكتب في المكتبة",
    "dashboard.member.since": "عضو منذ",
    "dashboard.recent.orders": "المشتريات الأخيرة",
    "dashboard.your.ebooks": "كتبي الرقمية",
    "dashboard.download": "تحميل",
    "dashboard.account.settings": "إعدادات الحساب",
    "dashboard.name": "الاسم",
    "dashboard.email": "البريد الإلكتروني",
    "dashboard.signout": "تسجيل الخروج",
    "dashboard.order": "طلب",
    "dashboard.date": "التاريخ",
    "dashboard.status": "الحالة",
    "dashboard.delivered": "تم التسليم",
    "dashboard.processing": "قيد المعالجة",
    "dashboard.january": "يناير",

    // Contact
    "contact.title": "تواصل معنا",
    "contact.subtitle": "هل لديك أسئلة حول مكتبتنا الرقمية؟ نحن هنا لمساعدتك في رحلة القراءة.",
    "contact.send.message": "أرسل لنا رسالة",
    "contact.name": "الاسم",
    "contact.subject": "الموضوع",
    "contact.message": "الرسالة",
    "contact.send": "إرسال الرسالة",
    "contact.sending": "جاري الإرسال...",
    "contact.get.in.touch": "معلومات الاتصال",
    "contact.phone": "الهاتف",
    "contact.address": "العنوان",
    "contact.hours": "ساعات الدعم",
    "contact.faq": "الأسئلة الشائعة",
    "contact.shipping.question": "كم يستغرق الشحن؟",
    "contact.shipping.answer": "الشحن العادي يستغرق 3-5 أيام عمل. الشحن السريع متاح للتسليم خلال 1-2 يوم.",
    "contact.return.question": "هل يمكنني إرجاع كتاب؟",
    "contact.return.answer":
      "نعم! نقدم إرجاع لمدة 30 يوماً للكتب الفيزيائية في حالتها الأصلية. الكتب الإلكترونية غير قابلة للإرجاع.",
    "contact.download.question": "كيف أحمل كتبي الإلكترونية؟",
    "contact.download.answer":
      "بعد الشراء، يمكنك تحميل كتبك الإلكترونية من لوحة التحكم. ستتلقى أيضاً روابط التحميل عبر البريد الإلكتروني.",
    "contact.monday.friday": "الاثنين - الجمعة: 9:00 ص - 6:00 م",
    "contact.saturday": "السبت: 10:00 ص - 4:00 م",
    "contact.sunday": "الأحد: مغلق",
    "contact.library.street": "123 شارع المكتبة",
    "contact.booktown": "مدينة الكتب، BT 12345",
    "contact.thank.you": "شكراً لك على رسالتك! سنتواصل معك قريباً.",

    // Checkout
    "checkout.title": "الدفع",
    "checkout.shipping": "معلومات الشحن",
    "checkout.payment": "معلومات الدفع",
    "checkout.order.summary": "ملخص الطلب",
    "checkout.first.name": "الاسم الأول",
    "checkout.last.name": "اسم العائلة",
    "checkout.address": "العنوان",
    "checkout.city": "المدينة",
    "checkout.state": "الولاية",
    "checkout.zip": "الرمز البريدي",
    "checkout.card.name": "الاسم على البطاقة",
    "checkout.card.number": "رقم البطاقة",
    "checkout.expiry": "تاريخ الانتهاء",
    "checkout.cvv": "رمز الأمان",
    "checkout.subtotal": "المجموع الفرعي",
    "checkout.shipping.cost": "الشحن",
    "checkout.tax": "الضريبة",
    "checkout.free": "مجاني",
    "checkout.place.order": "تأكيد الطلب",
    "checkout.processing": "جاري المعالجة...",

    // Order Confirmation
    "order.confirmed": "تم تأكيد الطلب!",
    "order.thank.you": "شكراً لك على شرائك من مكتبة والدي",
    "order.details": "تفاصيل الطلب",
    "order.id": "رقم الطلب",
    "order.date": "تاريخ الطلب",
    "order.status": "الحالة",
    "order.confirmed.status": "مؤكد",
    "order.whats.next": "ما التالي؟",
    "order.email.confirmation": "• ستتلقى تأكيد بالبريد الإلكتروني قريباً",
    "order.physical.shipping": "• سيتم شحن الكتب الفيزيائية خلال 2-3 أيام عمل",
    "order.ebooks.available": "• الكتب الإلكترونية متاحة للتحميل فوراً",
    "order.track.dashboard": "• تتبع طلبك في لوحة التحكم",
    "order.view.downloads": "عرض التحميلات",
    "order.back.home": "العودة للرئيسية",

    // Common
    "common.view.details": "عرض التفاصيل",
    "common.view.all": "عرض جميع الكتب",
    "common.loading": "جاري التحميل...",
    "common.error": "حدث خطأ",
    "common.success": "نجح",
    "common.cancel": "إلغاء",
    "common.save": "حفظ",
    "common.edit": "تعديل",
    "common.delete": "حذف",
    "common.by": "بواسطة",
    "common.price": "السعر",
    "common.category": "النوع",
    "common.format": "الصيغة الرقمية",
    "common.search": "بحث",
    "common.filter": "تصفية",
    "common.sort": "ترتيب",
    "common.apply": "تطبيق",
    "common.reset": "إعادة تعيين",

    // Login Modal
    "modal.login.required": "يرجى تسجيل الدخول للمتابعة",
    "modal.login.cart": "يرجى تسجيل الدخول لإضافة الكتب إلى قائمة القراءة.",
    "modal.login.read": "يرجى تسجيل الدخول لبدء قراءة هذا الكتاب.",
    "modal.login.checkout": "يرجى تسجيل الدخول لإتمام الشراء.",
    "modal.create.account": "إنشاء حساب",
    "modal.sign.in": "تسجيل الدخول",
    "modal.already.member": "لديك حساب بالفعل؟ سجل الدخول",
    "modal.new.member": "ليس لديك حساب؟ أنشئ حساباً",

    // E-Library
    "elibrary.digital.only": "مكتبة رقمية متميزة",
    "elibrary.instant.download": "وصول فوري",
    "elibrary.unlimited.access": "وصول مدى الحياة",
    "elibrary.cloud.access": "اقرأ في أي مكان",
    "elibrary.no.shipping": "تسليم رقمي فوري",
    "elibrary.multi.device": "متعدد الأجهزة",
    "elibrary.available.immediately": "متاح فوراً",
    "elibrary.yours.forever": "ملكك إلى الأبد",
    "elibrary.sync.devices": "مزامنة عبر الأجهزة",
    "elibrary.phone.tablet.computer": "هاتف، جهاز لوحي، كمبيوتر",
    "elibrary.premium.digital": "كتاب إلكتروني متميز",
    "elibrary.lifetime.ownership": "ملكية مدى الحياة",
    "elibrary.instant.download.desc": "تحميل فوري",

    // Coming Soon / Upcoming
    "book.coming.soon": "قريباً",
    "book.pre.order": "طلب مسبق",
    "book.release.date": "متاح",
    "book.notify.me": "أعلمني",
    "book.available.soon": "متوفر قريباً",
    "category.coming.soon": "الإصدارات القادمة",
    "upcoming.releases": "الإصدارات القادمة",
    "upcoming.subtitle": "إضافات جديدة ومثيرة لمجموعتنا الرقمية",
    "upcoming.new.arrivals": "الوافدات الجديدة",

    // Footer
    "footer.quick.links": "روابط سريعة",
    "footer.categories": "الفئات",
    "footer.about": "حول",
    "footer.history": "التاريخ",
    "footer.memoir": "المذكرات",
    "footer.religion": "الدين",
    "footer.biography": "السيرة الذاتية",
    "footer.all.rights": "جميع الحقوق محفوظة",

    // Testimonials
    "testimonial.1": "مجموعة رائعة من الكتب! الجودة استثنائية والتسليم كان سريعاً.",
    "testimonial.2": "وجدت بعض العناوين النادرة هنا التي لم أجدها في أي مكان آخر. أنصح بشدة!",
    "testimonial.3": "خدمة عملاء رائعة وتحميل الكتب الإلكترونية يعمل بشكل مثالي.",
    "testimonial.sarah": "سارة جونسون",
    "testimonial.michael": "مايكل تشين",
    "testimonial.emily": "إيميلي ديفيس",

    // Categories
    "category.history": "التاريخ",
    "category.memoir": "المذكرات",
    "category.religion": "الدين",
    "category.biography": "السيرة الذاتية",
    "category.philosophy": "الفلسفة",
    "category.literature": "الأدب",

    // Misc
    digital: "رقمي",
    ebook: "كتاب إلكتروني",
    "please.wait": "يرجى الانتظار...",
    "enter.library": "دخول المكتبة",
    "join.library": "انضم للمكتبة",
    "start.reading": "ابدأ القراءة فوراً بعد الشراء. لا انتظار، لا تأخير.",
    "read.anywhere": "اوصل إلى مكتبتك من أي جهاز، في أي مكان في العالم.",
    "own.forever": "امتلك كتبك إلى الأبد. لا اشتراكات، لا تواريخ انتهاء.",
    // Strategic Studies Page
    "strategic.title": "الدراسات والتحليلات الاستراتيجية",
    "strategic.subtitle": "أبحاث وتحليلات وخدمات استشارية متخصصة للتحديات العالمية المعقدة.",
    "strategic.description": "يقدم فريقنا دراسات معمقة ورؤى عملية في الجغرافيا السياسية، الاستراتيجية العسكرية، الأمن السيبراني، والذكاء الاقتصادي.",
    "strategic.case1.title": "تقييم المخاطر الجيوسياسية",
    "strategic.case1.description": "تحليل شامل لديناميكيات القوى الإقليمية والعلاقات الدولية.",
    "strategic.case2.title": "تهديدات الأمن السيبراني",
    "strategic.case2.description": "استراتيجيات الدفاع الرقمي وتقييم التهديدات للمؤسسات والحكومات.",
    "strategic.case3.title": "الذكاء الاقتصادي",
    "strategic.case3.description": "تحليل الأسواق والتنبؤات والدراسات الاقتصادية.",
    "strategic.case4.title": "الاستراتيجية والتخطيط العسكري",
    "strategic.case4.description": "تخطيط الدفاع والعمليات العسكرية الاستراتيجية للأمن الوطني.",
    "strategic.our.cases": "دراسات الحالة",
    "strategic.cases.subtitle": "استكشف أحدث مشاريعنا في البحث والاستشارات الاستراتيجية.",
    "strategic.contact.form": "نموذج التواصل مع فريق الدراسات الاستراتيجية",
    "strategic.contact.subtitle": "أرسل طلبك للتحليل أو الاستشارة. سيقوم خبراؤنا بالرد خلال 24-48 ساعة.",
    "strategic.name": "الاسم الكامل",
    "strategic.email": "البريد الإلكتروني",
    "strategic.phone": "رقم الهاتف",
    "strategic.subject": "الموضوع",
    "strategic.request": "تفاصيل الطلب",
    "strategic.request.placeholder": "صف احتياجاتك للتحليل أو الاستشارة الاستراتيجية...",
    "strategic.submit": "إرسال الطلب",
    "strategic.submitting": "جاري الإرسال...",
    "strategic.thank.you": "شكراً لطلبك! سيتواصل معك فريقنا قريباً.",
    "strategic.placeholder.fullname": "أدخل اسمك الكامل",
    "strategic.placeholder.email": "أدخل بريدك الإلكتروني",
    "strategic.placeholder.phone": "أدخل رقم هاتفك",
    "strategic.placeholder.subject": "موضوع طلبك باختصار",
    "strategic.response.timeline": "جدول الاستجابة",
    "strategic.response.timeline.desc": "يقوم فريق الدراسات الاستراتيجية بمراجعة جميع الطلبات بعناية. يمكنك توقع استجابة أولية خلال 24-48 ساعة، مع تقديم مقترحات تحليل مفصلة خلال 3-5 أيام عمل حسب تعقيد طلبك.",
    // تخصصات الدراسات الاستراتيجية
    "strategic.specialization.economic": "الذكاء الاقتصادي",
    "strategic.specialization.economic.desc": "تحليل الأسواق والتنبؤات الاقتصادية",
    "strategic.specialization.cyber": "الأمن السيبراني",
    "strategic.specialization.cyber.desc": "تقييم التهديدات واستراتيجيات الدفاع الرقمي",
    "strategic.specialization.military": "الاستراتيجية العسكرية",
    "strategic.specialization.military.desc": "تخطيط الدفاع والعمليات العسكرية الاستراتيجية",
    "strategic.specialization.geopolitical": "التحليل الجيوسياسي",
    "strategic.specialization.geopolitical.desc": "ديناميكيات القوى الإقليمية والعلاقات الدولية",
    "strategic.category.cyber": "الأمن السيبراني",
    "strategic.category.geopolitical": "الجيوسياسة",
    "strategic.category.military": "الاستراتيجية العسكرية",
    "strategic.category.economic": "الذكاء الاقتصادي",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") as Language
    if (storedLanguage && (storedLanguage === "en" || storedLanguage === "ar")) {
      setLanguage(storedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("language", language)
    document.documentElement.lang = language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
  }, [language])

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  const isRTL = language === "ar"

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRTL,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
