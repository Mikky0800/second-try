import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import prisma from '@/lib/prisma'
import LikeButton from '@/components/LikeButton'
import CommentForm from '@/components/CommentForm'
import { FiArrowLeft, FiCalendar, FiUser, FiTag } from 'react-icons/fi'

interface PostPageProps {
  params: { slug: string }
}

async function getPost(slug: string) {
  return prisma.post.findFirst({
    where: { slug, published: true },
    include: {
      comments: {
        where: { approved: true },
        orderBy: { createdAt: 'desc' }
      },
      _count: { select: { likes: true } }
    }
  })
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPost(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-purple-300 hover:text-amber-200 mb-8 transition-colors"
        >
          <FiArrowLeft /> Torna al Blog
        </Link>

        {/* Main Content */}
        <article className="bg-purple-900/30 border border-purple-500/20 rounded-2xl overflow-hidden">
          {/* Cover Image */}
          {post.coverImage && (
            <div className="relative aspect-video">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="flex items-center gap-1 px-3 py-1 bg-pink-500/20 text-pink-300 text-sm font-medium rounded-full">
                <FiTag /> {post.category}
              </span>
              <span className="flex items-center gap-1 text-purple-300 text-sm">
                <FiCalendar />
                {new Date(post.createdAt).toLocaleDateString('it-IT', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {post.title}
            </h1>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-purple-200 leading-relaxed whitespace-pre-wrap">
                {post.content}
              </div>
            </div>

            {/* Like Button */}
            <div className="border-t border-purple-500/30 pt-6 mt-8">
              <LikeButton postId={post.id} initialLikes={post._count.likes} />
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-8">Commenti ({post.comments.length})</h2>

          {/* Comment Form */}
          <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Lascia un commento</h3>
            <CommentForm postId={post.id} />
          </div>

          {/* Comments List */}
          {post.comments.length > 0 ? (
            <div className="space-y-4">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-purple-900/20 border border-purple-500/20 rounded-xl p-5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <FiUser className="text-amber-300" />
                    <span className="font-medium text-white">{comment.name}</span>
                    <span className="text-purple-400 text-sm">
                      {new Date(comment.createdAt).toLocaleDateString('it-IT')}
                    </span>
                  </div>
                  <p className="text-purple-200 whitespace-pre-wrap">{comment.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-purple-300 text-center py-8">
              Nessun commento ancora. Sii il primo a commentare!
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
