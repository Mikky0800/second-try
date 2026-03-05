import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import prisma from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

// PUT update comment (approve/unapprove) - admin only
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

  const comment = await prisma.comment.update({
    where: { id },
    data: { approved: data.approved }
  })

  return NextResponse.json(comment)
}

// DELETE comment - admin only
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return NextResponse.json({ error: 'Non autorizzato' }, { status: 401 })
  }

  const { id } = params

  await prisma.comment.delete({
    where: { id }
  })

  return NextResponse.json({ success: true })
}
