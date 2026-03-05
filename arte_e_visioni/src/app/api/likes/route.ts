import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// POST toggle like
export async function POST(request: NextRequest) {
  const data = await request.json()
  const { visitorId, postId, galleryItemId } = data

  if (!visitorId) {
    return NextResponse.json(
      { error: 'ID visitatore richiesto' },
      { status: 400 }
    )
  }

  if (!postId && !galleryItemId) {
    return NextResponse.json(
      { error: 'Devi specificare un post o un elemento della galleria' },
      { status: 400 }
    )
  }

  try {
    // Check if like exists
    const existingLike = await prisma.like.findFirst({
      where: {
        visitorId,
        ...(postId ? { postId } : { galleryItemId })
      }
    })

    if (existingLike) {
      // Remove like
      await prisma.like.delete({
        where: { id: existingLike.id }
      })
      return NextResponse.json({ liked: false })
    } else {
      // Add like
      await prisma.like.create({
        data: {
          visitorId,
          postId: postId || null,
          galleryItemId: galleryItemId || null
        }
      })
      return NextResponse.json({ liked: true })
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json({ error: 'Errore interno' }, { status: 500 })
  }
}

// GET check if liked
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const visitorId = searchParams.get('visitorId')
  const postId = searchParams.get('postId')
  const galleryItemId = searchParams.get('galleryItemId')

  if (!visitorId) {
    return NextResponse.json({ liked: false })
  }

  const like = await prisma.like.findFirst({
    where: {
      visitorId,
      ...(postId ? { postId } : { galleryItemId })
    }
  })

  return NextResponse.json({ liked: !!like })
}
