import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import prisma from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

// GET all posts (public: only published, admin: all)
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions)
  const { searchParams } = new URL(request.url)
  const featured = searchParams.get('featured') === 'true'
  const category = searchParams.get('category')

  const where: any = {}
  
  if (!session) {
    where.published = true
  }
  
  if (featured) {
    where.featured = true
  }
  
  if (category) {
    where.category = category
  }

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      _count: {
        select: { comments: true, likes: true }
      }
    }
  })

  return NextResponse.json(posts)
}

// POST create new post (admin only)
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 })
  }

  const data = await request.json()
  
  // Generate slug from title
  const slug = data.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    + '-' + Date.now().toString(36)

  const post = await prisma.post.create({
    data: {
      ...data,
      slug
    }
  })

  return NextResponse.json(post, { status: 201 })
}
