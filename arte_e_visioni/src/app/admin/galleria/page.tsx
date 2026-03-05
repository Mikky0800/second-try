'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiStar, FiX, FiUpload } from 'react-icons/fi'

interface GalleryItem {
  id: string
  title: string
  slug: string
  description: string | null
  imageUrl: string
  category: string
  published: boolean
  featured: boolean
  createdAt: string
}

const categories = [
  { value: 'foto_eventi', label: 'Foto Eventi' },
  { value: 'arte_digitale', label: 'Arte Digitale' },
  { value: 'testi_teatrali', label: 'Testi Teatrali' },
]

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    category: 'foto_eventi',
    published: false,
    featured: false
  })

  const fetchItems = () => {
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => {
        setItems(data)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formDataUpload = new FormData()
    formDataUpload.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload
      })
      const data = await res.json()
      setFormData(prev => ({ ...prev, imageUrl: data.url }))
    } catch (error) {
      alert('Errore nel caricamento dell\'immagine')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const url = editingItem ? `/api/gallery/${editingItem.id}` : '/api/gallery'
    const method = editingItem ? 'PUT' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        setShowModal(false)
        setEditingItem(null)
        setFormData({ title: '', description: '', imageUrl: '', category: 'foto_eventi', published: false, featured: false })
        fetchItems()
      }
    } catch (error) {
      alert('Errore nel salvataggio')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Sei sicuro di voler eliminare questo elemento?')) return

    try {
      await fetch(`/api/gallery/${id}`, { method: 'DELETE' })
      fetchItems()
    } catch (error) {
      alert('Errore nell\'eliminazione')
    }
  }

  const openEditModal = (item: GalleryItem) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      description: item.description || '',
      imageUrl: item.imageUrl,
      category: item.category,
      published: item.published,
      featured: item.featured
    })
    setShowModal(true)
  }

  const openCreateModal = () => {
    setEditingItem(null)
    setFormData({ title: '', description: '', imageUrl: '', category: 'foto_eventi', published: false, featured: false })
    setShowModal(true)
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
        <h1 className="text-3xl font-bold text-white">Gestione Galleria</h1>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-pink-500 text-white font-medium rounded-lg hover:from-amber-600 hover:to-pink-600 transition-all"
        >
          <FiPlus /> Nuova Opera
        </button>
      </div>

      {/* Items Table */}
      <div className="bg-purple-900/30 border border-purple-500/20 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-purple-800/50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-purple-200">Immagine</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-purple-200">Titolo</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-purple-200">Categoria</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-purple-200">Stato</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-purple-200">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-500/20">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-purple-800/20">
                <td className="px-4 py-3">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <Image src={item.imageUrl || '/placeholder.jpg'} alt={item.title} fill className="object-cover" />
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-white font-medium">{item.title}</p>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-purple-700/50 text-purple-200 text-xs rounded-full">
                    {categories.find(c => c.value === item.category)?.label || item.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {item.published ? (
                      <span className="flex items-center gap-1 text-green-400 text-sm"><FiEye /> Pubblicato</span>
                    ) : (
                      <span className="flex items-center gap-1 text-purple-400 text-sm"><FiEyeOff /> Bozza</span>
                    )}
                    {item.featured && <FiStar className="text-amber-400" />}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-2 text-purple-300 hover:text-amber-300 transition-colors"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-purple-300 hover:text-red-400 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && (
          <div className="text-center py-12">
            <p className="text-purple-300">Nessuna opera in galleria. Crea la tua prima opera!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div className="bg-purple-900 border border-purple-500/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-purple-500/30">
              <h2 className="text-xl font-bold text-white">
                {editingItem ? 'Modifica Opera' : 'Nuova Opera'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-purple-300 hover:text-white">
                <FiX size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Titolo *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-2 bg-purple-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Descrizione</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 bg-purple-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Immagine *</label>
                <div className="flex items-center gap-4">
                  <input
                    type="text"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="URL dell'immagine o carica un file"
                    required
                    className="flex-1 px-4 py-2 bg-purple-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                  />
                  <label className="flex items-center gap-2 px-4 py-2 bg-purple-700 border border-purple-500/30 rounded-lg text-white cursor-pointer hover:bg-purple-600 transition-colors">
                    <FiUpload /> {uploading ? 'Caricamento...' : 'Carica'}
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" disabled={uploading} />
                  </label>
                </div>
                {formData.imageUrl && (
                  <div className="mt-2 relative w-32 h-32 rounded-lg overflow-hidden">
                    <Image src={formData.imageUrl} alt="Preview" fill className="object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">Categoria *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 bg-purple-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="w-5 h-5 rounded border-purple-500/30 bg-purple-800/50 text-amber-500 focus:ring-amber-400/50"
                  />
                  <span className="text-purple-200">Pubblicato</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 rounded border-purple-500/30 bg-purple-800/50 text-amber-500 focus:ring-amber-400/50"
                  />
                  <span className="text-purple-200">In Evidenza</span>
                </label>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-purple-500/30 text-purple-200 rounded-lg hover:bg-purple-800/50 transition-colors"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-amber-500 to-pink-500 text-white font-medium rounded-lg hover:from-amber-600 hover:to-pink-600 transition-all"
                >
                  {editingItem ? 'Salva Modifiche' : 'Crea Opera'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
