'use client'

import { useEffect, useState } from 'react'
import { FiCheck, FiX, FiTrash2, FiFilter } from 'react-icons/fi'

interface Comment {
  id: string
  name: string
  email: string
  message: string
  approved: boolean
  createdAt: string
  post?: { id: string; title: string; slug: string } | null
  galleryItem?: { id: string; title: string; slug: string } | null
}

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')

  const fetchComments = () => {
    let url = '/api/comments'
    if (filter === 'pending') url += '?approved=false'
    else if (filter === 'approved') url += '?approved=true'

    fetch(url)
      .then(res => res.json())
      .then(data => {
        setComments(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchComments()
  }, [filter])

  const handleApprove = async (id: string, approved: boolean) => {
    try {
      await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approved })
      })
      fetchComments()
    } catch (error) {
      alert('Errore nell\'aggiornamento')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Sei sicuro di voler eliminare questo commento?')) return

    try {
      await fetch(`/api/comments/${id}`, { method: 'DELETE' })
      fetchComments()
    } catch (error) {
      alert('Errore nell\'eliminazione')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Gestione Commenti</h1>
        
        {/* Filter */}
        <div className="flex items-center gap-2">
          <FiFilter className="text-purple-300" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'pending' | 'approved')}
            className="px-4 py-2 bg-purple-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50"
          >
            <option value="all">Tutti</option>
            <option value="pending">In Attesa</option>
            <option value="approved">Approvati</option>
          </select>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className={`bg-purple-900/30 border rounded-xl p-6 ${
              comment.approved ? 'border-purple-500/20' : 'border-amber-500/30'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold text-white">{comment.name}</span>
                  <span className="text-purple-400 text-sm">{comment.email}</span>
                  <span className="text-purple-500 text-sm">
                    {new Date(comment.createdAt).toLocaleDateString('it-IT', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  {!comment.approved && (
                    <span className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full">
                      In attesa
                    </span>
                  )}
                </div>
                <p className="text-purple-200 mb-3 whitespace-pre-wrap">{comment.message}</p>
                <p className="text-purple-400 text-sm">
                  su: {comment.post?.title || comment.galleryItem?.title || 'Elemento rimosso'}
                </p>
              </div>

              <div className="flex items-center gap-2 ml-4">
                {!comment.approved ? (
                  <button
                    onClick={() => handleApprove(comment.id, true)}
                    className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
                    title="Approva"
                  >
                    <FiCheck />
                  </button>
                ) : (
                  <button
                    onClick={() => handleApprove(comment.id, false)}
                    className="p-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors"
                    title="Rimuovi approvazione"
                  >
                    <FiX />
                  </button>
                )}
                <button
                  onClick={() => handleDelete(comment.id)}
                  className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                  title="Elimina"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}

        {comments.length === 0 && (
          <div className="text-center py-12 bg-purple-900/30 border border-purple-500/20 rounded-xl">
            <p className="text-purple-300">
              {filter === 'pending' ? 'Nessun commento in attesa di approvazione' :
               filter === 'approved' ? 'Nessun commento approvato' :
               'Nessun commento ricevuto'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
