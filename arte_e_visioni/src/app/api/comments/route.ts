import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import prisma from '@/lib/prisma'
import { authOptions } from '@/lib/auth'
import { sendCommentNotification } from '@/lib/email'

// GET all comments (admin only)
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const approved = searchParams.get('approved')

  const where: any = {}
  if (approved !== null) {
    where.approved = approved === 'true'
  }

  const comments = await prisma.comment.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      post: { select: { id: true, title: true, slug: true } },
      galleryItem: { select: { id: true, title: true, slug: true } }
    }
  })

  return NextResponse.json(comments)
}

// POST create new comment (public)
export async function POST(request: NextRequest) {
  const data = await request.json()
  const { name, email, message, postId, galleryItemId } = data

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Nome, email e messaggio sono richiesti' },
      { status: 400 }
    )
  }

  if (!postId && !galleryItemId) {
    return NextResponse.json(
      { error: 'Devi specificare un post o un elemento della galleria' },
      { status: 400 }
    )
  }

  const comment = await prisma.comment.create({
    data: {
      name,
      email,
      message,
      postId,
      galleryItemId
    },
    include: {
      post: { select: { title: true, slug: true } },
      galleryItem: { select: { title: true, slug: true } }
    }
  })

  // Send email notification
  const item = comment.post || comment.galleryItem
  if (item) {
    await sendCommentNotification({
      itemTitle: item.title,
      itemType: comment.post ? 'post' : 'gallery',
      itemSlug: item.slug,
      commentAuthor: name,
      commentEmail: email,
      commentMessage: message
    })
  }

  return NextResponse.json(comment, { status: 201 })
}
