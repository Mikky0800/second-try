import prisma from '@/lib/prisma'
import PostCard from '@/components/PostCard'

export const dynamic = 'force-dynamic'

async function getPosts() {
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { comments: true, likes: true } } }
  })
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
              Blog
            </span>
          </h1>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">
            Riflessioni, storie e dietro le quinte delle mie creazioni artistiche.
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={{ ...post, createdAt: post.createdAt.toISOString() }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-purple-300 text-lg">Nessun articolo pubblicato ancora.</p>
            <p className="text-purple-400 mt-2">Torna presto per nuovi contenuti!</p>
          </div>
        )}
      </div>
    </div>
  )
}
