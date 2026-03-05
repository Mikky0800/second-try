import prisma from '@/lib/prisma'
import GalleryCard from '@/components/GalleryCard'
import { FiFilter } from 'react-icons/fi'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

interface GalleryPageProps {
  searchParams: { categoria?: string }
}

const categories = [
  { value: '', label: 'Tutte' },
  { value: 'foto_eventi', label: 'Foto Eventi' },
  { value: 'arte_digitale', label: 'Arte Digitale' },
  { value: 'testi_teatrali', label: 'Testi Teatrali' },
]

async function getGalleryItems(category?: string) {
  return prisma.galleryItem.findMany({
    where: {
      published: true,
      ...(category ? { category: category as any } : {})
    },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { comments: true, likes: true } } }
  })
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const categoria = searchParams.categoria
  const items = await getGalleryItems(categoria)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Galleria
            </span>
          </h1>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">
            Esplora le mie opere: fotografie di eventi, arte digitale e testi teatrali.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <FiFilter className="text-purple-300" />
          {categories.map((cat) => (
            <Link
              key={cat.value}
              href={cat.value ? `/galleria?categoria=${cat.value}` : '/galleria'}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                categoria === cat.value || (!categoria && !cat.value)
                  ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white'
                  : 'bg-purple-800/50 text-purple-200 hover:bg-purple-700/50 border border-purple-500/30'
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        {/* Gallery Grid */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-purple-300 text-lg">Nessuna opera trovata in questa categoria.</p>
            <Link href="/galleria" className="text-amber-200 hover:text-amber-100 mt-2 inline-block">
              Vedi tutte le opere
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
