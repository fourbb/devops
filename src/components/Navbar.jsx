import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationsContext'
import { useMemo, useState } from 'react'

function formatRelative(isoDate) {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const minutes = Math.floor(diffMs / 60000)
  const hours = Math.floor(diffMs / 3600000)
  const days = Math.floor(diffMs / 86400000)

  if (minutes < 1) return 'Şimdi'
  if (minutes < 60) return `${minutes} dk önce`
  if (hours < 24) return `${hours} sa önce`
  return `${days} gün önce`
}

export default function Navbar({ onNewPost, darkMode, setDarkMode }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const {
    notifications,
    unreadCount,
    markAllAsRead,
    markOneAsRead,
    clearNotifications,
  } = useNotifications()

  const recentNotifications = useMemo(() => notifications.slice(0, 8), [notifications])

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  function handleOpenNotifications() {
    setNotifOpen(v => !v)
    if (!notifOpen && unreadCount > 0) {
      markAllAsRead()
    }
  }

  function handleNotificationClick(item) {
    markOneAsRead(item.id)
    setNotifOpen(false)

    if (item.link) {
      navigate(item.link)
    }
  }

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
            <svg width="15" height="15" viewBox="0 0 20 20" fill="white">
              <path d="M3 4h14v2H3zm0 5h14v2H3zm0 5h8v2H3z" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 dark:text-white tracking-tight">DevBoard</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(d => !d)}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {user && (
            <div className="relative">
              <button
                onClick={handleOpenNotifications}
                className="relative p-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title="Bildirimler"
              >
                🔔
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[360px] max-w-[calc(100vw-2rem)] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">Bildirimler</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {notifications.length} kayıt
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={markAllAsRead}
                        className="text-xs text-blue-500 hover:text-blue-600"
                      >
                        Tümünü oku
                      </button>
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-red-500 hover:text-red-600"
                      >
                        Temizle
                      </button>
                    </div>
                  </div>

                  <div className="max-h-[420px] overflow-y-auto">
                    {recentNotifications.length === 0 ? (
                      <div className="p-6 text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Henüz bildirim yok.</p>
                      </div>
                    ) : (
                      recentNotifications.map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleNotificationClick(item)}
                          className={`w-full text-left px-4 py-3 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                            !item.read ? 'bg-blue-50/70 dark:bg-blue-950/20' : ''
                          } ${item.link ? 'cursor-pointer' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                {item.title}
                              </p>
                              <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 leading-5">
                                {item.message}
                              </p>
                            </div>

                            <span className="shrink-0 text-[11px] text-gray-400">
                              {formatRelative(item.createdAt)}
                            </span>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {user ? (
            <>
              <button
                onClick={onNewPost}
                className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white text-sm px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5"
              >
                + <span className="hidden sm:block">Yeni gönderi</span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setMenuOpen(v => !v)}
                  className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-xs font-bold text-blue-600 dark:text-blue-400">
                    {user.avatar}
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:block">
                    {user.username}
                  </span>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg overflow-hidden">
                    <Link
                      to={`/profile/${user.username}`}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      Profilim
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      Çıkış yap
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white px-3 py-2"
              >
                Giriş yap
              </Link>
              <Link
                to="/register"
                className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-lg font-medium transition-all"
              >
                Kayıt ol
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}