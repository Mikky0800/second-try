'use client'

import { useSession } from 'next-auth/react'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { SessionProvider } from 'next-auth/react'
import { FiHome, FiImage, FiFileText, FiMessageSquare, FiLogOut, FiBarChart2 } from 'react-icons/fi'

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated' && pathname !== '/admin/login') {
      router.push('/admin/login')
    }
  }, [status, pathname, router])

  // Login page doesn't need admin layout
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: FiBarChart2 },
    { href: '/admin/galleria', label: 'Galleria', icon: FiImage },
    { href: '/admin/posts', label: 'Blog Posts', icon: FiFileText },
    { href: '/admin/commenti', label: 'Commenti', icon: FiMessageSquare },
  ]

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-purple-900/50 border-r border-purple-500/30 min-h-screen fixed left-0 top-0 pt-20">
        <nav className="p-4">
          <div className="mb-6">
            <p className="text-purple-300 text-sm">Benvenuto,</p>
            <p className="text-white font-semibold">{session.user?.name || session.user?.email}</p>
          </div>
          
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30'
                      : 'text-purple-200 hover:bg-purple-800/50'
                  }`}
                >
                  <item.icon /> {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-8 border-t border-purple-500/30">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-purple-300 hover:text-white transition-colors"
            >
              <FiHome /> Torna al Sito
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors w-full text-left"
            >
              <FiLogOut /> Esci
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </SessionProvider>
  )
}
