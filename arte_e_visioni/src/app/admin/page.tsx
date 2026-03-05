'use client'

import { useEffect, useState } from 'react'
import { FiImage, FiFileText, FiMessageSquare, FiHeart, FiAlertCircle } from 'react-icons/fi'

interface Stats {
  posts: number
  galleryItems: number
  comments: number
  pendingComments: number
  likes: number
  recentComments: Array<{
    id: string
    name: string
    message: string
    createdAt: string
    post?: { title: string } | null
    galleryItem?: { title: string } | null
  }>
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/20 rounded-lg">
              <FiImage className="text-amber-400 text-xl" />
            </div>
            <div>
              <p className="text-purple-300 text-sm">Opere in Galleria</p>
              <p className="text-2xl font-bold text-white">{stats?.galleryItems || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-pink-500/20 rounded-lg">
              <FiFileText className="text-pink-400 text-xl" />
            </div>
            <div>
              <p className="text-purple-300 text-sm">Articoli Blog</p>
              <p className="text-2xl font-bold text-white">{stats?.posts || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-500/20 rounded-lg">
              <FiMessageSquare className="text-indigo-400 text-xl" />
            </div>
            <div>
              <p className="text-purple-300 text-sm">Commenti Totali</p>
              <p className="text-2xl font-bold text-white">{stats?.comments || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-500/20 rounded-lg">
              <FiHeart className="text-red-400 text-xl" />
            </div>
            <div>
              <p className="text-purple-300 text-sm">Mi Piace Totali</p>
              <p className="text-2xl font-bold text-white">{stats?.likes || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Comments Alert */}
      {stats?.pendingComments && stats.pendingComments > 0 && (
        <div className="mb-8 p-4 bg-amber-500/20 border border-amber-500/50 rounded-xl flex items-center gap-4">
          <FiAlertCircle className="text-amber-400 text-xl flex-shrink-0" />
          <div>
            <p className="text-white font-medium">Hai {stats.pendingComments} commenti in attesa di approvazione</p>
            <a href="/admin/commenti" className="text-amber-200 hover:text-amber-100 text-sm">
              Vai alla gestione commenti →
            </a>
          </div>
        </div>
      )}

      {/* Recent Comments */}
      <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Commenti Recenti</h2>
        {stats?.recentComments && stats.recentComments.length > 0 ? (
          <div className="space-y-4">
            {stats.recentComments.map((comment) => (
              <div key={comment.id} className="p-4 bg-purple-800/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{comment.name}</span>
                  <span className="text-purple-400 text-sm">
                    {new Date(comment.createdAt).toLocaleDateString('it-IT')}
                  </span>
                </div>
                <p className="text-purple-200 text-sm line-clamp-2">{comment.message}</p>
                <p className="text-purple-400 text-xs mt-2">
                  su: {comment.post?.title || comment.galleryItem?.title || 'Elemento rimosso'}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-purple-300 text-center py-8">Nessun commento ancora</p>
        )}
      </div>
    </div>
  )
}
