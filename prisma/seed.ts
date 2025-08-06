
import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'
import { mockBooks } from '../data/mockData'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')


  // Seed books from mockBooks
  for (const book of mockBooks) {
    await prisma.book.upsert({
      where: { id: book.id },
      update: book,
      create: book,
    })
  }
  console.log('✅ Books seeded from mockBooks')

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@dadslibrary.com' },
    update: {},
    create: {
      email: 'admin@dadslibrary.com',
      password: await hashPassword('admin123'),
      name: 'Admin User',
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin user created:', adminUser.email)

  // Create strategic studies
  const strategicStudies = [
    {
      title: 'Geopolitical Risk Assessment',
      description: 'Comprehensive analysis of regional power dynamics and international relations.',
      category: 'GEOPOLITICS' as const,
      status: 'PUBLISHED' as const,
      featured: true,
      content: 'Our geopolitical risk assessment provides deep insights into regional power dynamics, international relations, and emerging threats. We analyze political stability, economic factors, and security concerns to help organizations make informed strategic decisions.',
    },
    {
      title: 'Cybersecurity Threat Analysis',
      description: 'Digital defense strategies and threat assessment for organizations and governments.',
      category: 'CYBERSECURITY' as const,
      status: 'PUBLISHED' as const,
      featured: true,
      content: 'Our cybersecurity experts provide comprehensive threat analysis, vulnerability assessments, and strategic recommendations for digital defense. We help organizations protect their critical assets and maintain operational security.',
    },
    {
      title: 'Economic Intelligence Reports',
      description: 'Market analysis, forecasting, and economic impact studies.',
      category: 'ECONOMIC_INTELLIGENCE' as const,
      status: 'PUBLISHED' as const,
      featured: true,
      content: 'Our economic intelligence team delivers detailed market analysis, economic forecasting, and impact studies. We help clients understand market trends, identify opportunities, and mitigate economic risks.',
    },
    {
      title: 'Military Strategy & Defense Planning',
      description: 'Defense planning and strategic military operations for national security.',
      category: 'MILITARY_STRATEGY' as const,
      status: 'PUBLISHED' as const,
      featured: true,
      content: 'Our military strategy experts provide comprehensive defense planning, operational analysis, and strategic recommendations for national security. We support defense organizations with tactical and strategic insights.',
    },
    {
      title: 'Regional Security Assessment',
      description: 'In-depth analysis of regional security challenges and opportunities.',
      category: 'GEOPOLITICS' as const,
      status: 'DRAFT' as const,
      featured: false,
      content: 'This study focuses on regional security dynamics, analyzing potential conflicts, alliance structures, and security cooperation mechanisms.',
    },
    {
      title: 'Cyber Warfare Capabilities Study',
      description: 'Analysis of state and non-state cyber warfare capabilities.',
      category: 'CYBERSECURITY' as const,
      status: 'ARCHIVED' as const,
      featured: false,
      content: 'Comprehensive study of cyber warfare capabilities, attack vectors, and defensive strategies employed by various actors.',
    },
  ]

  for (const study of strategicStudies) {
    const createdStudy = await prisma.strategicStudy.upsert({
      where: { title: study.title },
      update: study,
      create: study,
    })
    console.log('✅ Strategic study created:', createdStudy.title)
  }

  // Create some sample strategic requests
  const strategicRequests = [
    {
      name: 'John Smith',
      email: 'john.smith@company.com',
      phone: '+1-555-0123',
      subject: 'Regional Security Analysis Request',
      request: 'We need a comprehensive analysis of security risks in the Middle East region for our upcoming expansion plans.',
      status: 'pending',
      priority: 'high',
    },
    {
      name: 'Sarah Johnson',
      email: 'sarah.j@techcorp.com',
      phone: '+1-555-0456',
      subject: 'Cybersecurity Assessment',
      request: 'Our organization requires a thorough cybersecurity threat assessment and recommendations for improving our digital defense posture.',
      status: 'in_progress',
      priority: 'urgent',
    },
    {
      name: 'Michael Chen',
      email: 'mchen@investment.com',
      subject: 'Economic Impact Study',
      request: 'We are looking for an economic impact study on the potential effects of new trade policies on our investment portfolio.',
      status: 'completed',
      priority: 'normal',
    },
    {
      name: 'Emily Rodriguez',
      email: 'emily.r@defense.gov',
      phone: '+1-555-0789',
      subject: 'Military Strategy Consultation',
      request: 'Request for strategic military consultation regarding defense planning and operational readiness assessment.',
      status: 'pending',
      priority: 'high',
    },
  ]

  for (const request of strategicRequests) {
    const createdRequest = await prisma.strategicRequest.upsert({
      where: { email: request.email },
      update: request,
      create: request,
    })
    console.log('✅ Strategic request created:', createdRequest.subject)
  }

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })