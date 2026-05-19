import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Footer from './Footer'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, profile, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = (
    <>
      <Link to="/" className="text-gray-600 hover:text-primary-600 transition-colors" onClick={() => setMenuOpen(false)}>
        世界地图
      </Link>
      {user ? (
        <>
          <Link to="/my-travels" className="text-gray-600 hover:text-primary-600 transition-colors" onClick={() => setMenuOpen(false)}>
            我的足迹
          </Link>
          <span className="text-gray-400 hidden md:inline">|</span>
          <span className="text-gray-500 text-xs hidden md:inline">
            {profile?.username ?? user.email}
          </span>
          <button
            onClick={() => { signOut(); setMenuOpen(false) }}
            className="text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
          >
            退出
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="text-gray-600 hover:text-primary-600 transition-colors" onClick={() => setMenuOpen(false)}>
            登录
          </Link>
          <Link
            to="/register"
            className="bg-primary-500 text-white px-3 py-1.5 rounded-md hover:bg-primary-600 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            注册
          </Link>
        </>
      )}
    </>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary-600 tracking-wide">
            旅行足迹
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4 text-sm">
            {navLinks}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-600 text-2xl leading-none cursor-pointer"
          >
            {menuOpen ? 'x' : '='}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden flex flex-col gap-3 px-4 pb-4 text-sm border-t border-gray-100 pt-3">
            {navLinks}
          </nav>
        )}
      </header>
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
