import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, profile, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary-600 tracking-wide">
            旅行足迹
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/" className="text-gray-600 hover:text-primary-600 transition-colors">
              世界地图
            </Link>
            {user ? (
              <>
                <Link to="/my-travels" className="text-gray-600 hover:text-primary-600 transition-colors">
                  我的足迹
                </Link>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500 text-xs">
                  {profile?.username ?? user.email}
                </span>
                <button
                  onClick={signOut}
                  className="text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                >
                  退出
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-600 transition-colors">
                  登录
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-500 text-white px-3 py-1.5 rounded-md hover:bg-primary-600 transition-colors"
                >
                  注册
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
