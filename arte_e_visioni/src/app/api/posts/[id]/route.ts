import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import prisma from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

// GET single post by id or slug
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  const { id } = params

  const post = await prisma.post.findFirst({
    where: {
      OR: [
        { id },
        { slug: id }
      ],
      ...(session ? {} : { published: true })
    },
    include: {
      comments: {
        where: session ? {} : { approved: true },
        orderBy: { createdAt: 'desc' }
      },
      _count: {
        select: { likes: true }
      }
    }
  })

  if (!post) {
    return NextResponse.json({ error: 'Post non trovato' }, { status: 404 })
  }

  return NextResponse.json(post)
}

// PUT update post (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 })
  }

  const data = await request.json()
  const { id } = params

  const post = await prisma.post.update({
    where: { id },
    data
  })

  return NextResponse.json(post)
}

// DELETE post (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 })
  }

  const { id } = params

  await prisma.post.delete({
    where: { id }
  })

  return NextResponse.json({ success: true })
}
