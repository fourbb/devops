import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PostCard from '../components/PostCard'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { useToast } from '../context/ToastContext'
import { useNotifications } from '../context/NotificationsContext'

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

export default function Profile({ onEditPost }) {
  const { username } = useParams()
  const { user, updateProfile } = useAuth()
  const { posts } = usePosts()
  const { showToast } = useToast()
  const { notifications, addNotification } = useNotifications()

  const isOwnProfile = user && user.username === username
  const [bioDraft, setBioDraft] = useState(isOwnProfile ? user.bio || '' : '')
  const [savedMessage, setSavedMessage] = useState('')
  const [activeTab, setActiveTab] = useState('posts')

  const profilePosts = useMemo(() => {
    return posts.filter(post => post.author === username).sort((a, b) => b.id - a.id)
  }, [posts, username])

  const savedPosts = useMemo(() => {
    if (!isOwnProfile) return []
    const savedIds = user?.savedPosts || []
    return posts.filter(post => savedIds.includes(post.id)).sort((a, b) => b.id - a.id)
  }, [posts, user, isOwnProfile])

  const totalUpvotes = useMemo(() => {
    return profilePosts.reduce((sum, post) => sum + post.upvotes, 0)
  }, [profilePosts])

  const totalCommentsOnMyPosts = useMemo(() => {
    return profilePosts.reduce((sum, post) => sum + ((post.comments || []).length), 0)
  }, [profilePosts])

  const topCategory = useMemo(() => {
    const counts = profilePosts.reduce((acc, post) => {
      const key = post.category || 'Tartışma'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
    return sorted[0]?.[0] || '—'
  }, [profilePosts])

  const mostLikedPost = useMemo(() => {
    if (!profilePosts.length) return null
    return [...profilePosts].sort((a, b) => b.upvotes - a.upvotes)[0]
  }, [profilePosts])

  const recentActivity = useMemo(() => {
    return notifications.slice(0, 6)
  }, [notifications])

  function handleSaveBio(e) {
    e.preventDefault()
    if (!isOwnProfile) return
    updateProfile(bioDraft)
    addNotification({
      title: 'Profil güncellendi',
      message: 'Biyografi bilgilerin başarıyla güncellendi.',
      type: 'success',
    })
    setSavedMessage('Profil bilgisi güncellendi.')
    showToast('Profil bilgisi güncellendi.', 'success')
    setTimeout(() => setSavedMessage(''), 1500)
  }

  const shownPosts = activeTab === 'posts' ? profilePosts : savedPosts

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <section className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8 shadow-sm mb-6">
        <div className="grid md:grid-cols-[auto_1fr_auto] gap-5 items-start">
          <div className="w-20 h-20 rounded-3xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-2xl font-bold text-blue-600 dark:text-blue-400">
            {username?.slice(0, 2)?.toUpperCase() || 'DB'}
          </div>

          <div>
            <p className="text-xs font-medium text-blue-500 dark:text-blue-400 mb-2">Profile</p>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              @{username}
            </h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {isOwnProfile ? `Topluluğa katılım: ${user?.joinDate || '-'}` : 'DevBoard üyesi'}
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-700 dark:text-gray-300">
              {isOwnProfile
                ? (user?.bio || 'Henüz biyografi eklenmemiş.')
                : `${username} kullanıcısının paylaşımlarını görüntülüyorsun.`}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:min-w-[220px]">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Gönderi</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {profilePosts.length}
              </h3>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Toplam oy</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {totalUpvotes}
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500">Yorum alan içerikler</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{totalCommentsOnMyPosts}</h3>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500">En güçlü kategori</p>
          <h3 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">{topCategory}</h3>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500">Kaydedilenler</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{savedPosts.length}</h3>
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500">En çok oy alan post</p>
          <h3 className="mt-2 text-sm font-bold text-gray-900 dark:text-white line-clamp-2">
            {mostLikedPost ? mostLikedPost.title : 'Henüz veri yok'}
          </h3>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm mb-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Son aktiviteler</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Uygulama içindeki son işlem akışı
          </p>
        </div>

        <div className="space-y-3">
          {recentActivity.length === 0 ? (
            <div className="rounded-2xl bg-gray-50 dark:bg-gray-950 border border-dashed border-gray-300 dark:border-gray-700 p-5 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Henüz aktivite yok.</p>
            </div>
          ) : (
            recentActivity.map(item => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{item.title}</p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-6">{item.message}</p>
                  </div>
                  <span className="shrink-0 text-xs text-gray-400">{formatRelative(item.createdAt)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {isOwnProfile && (
        <section className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm mb-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Profili düzenle</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Kısa bir biyografi ekle.
            </p>
          </div>

          <form onSubmit={handleSaveBio}>
            <textarea
              rows={4}
              value={bioDraft}
              onChange={e => setBioDraft(e.target.value)}
              placeholder="Kendinden kısaca bahset..."
              className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400 resize-none"
            />

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-sm text-emerald-500">{savedMessage}</p>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium"
              >
                Kaydet
              </button>
            </div>
          </form>
        </section>
      )}

      {isOwnProfile && (
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setActiveTab('posts')}
            className={`px-4 py-2 rounded-xl text-sm font-medium border ${
              activeTab === 'posts'
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'
            }`}
          >
            Gönderilerim
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-xl text-sm font-medium border ${
              activeTab === 'saved'
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'
            }`}
          >
            Kaydedilenler
          </button>
        </div>
      )}

      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {!isOwnProfile
                ? `${username} tarafından paylaşılanlar`
                : activeTab === 'posts'
                ? 'Gönderilerim'
                : 'Kaydedilen gönderiler'}
            </h2>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {shownPosts.length} gönderi listeleniyor
            </p>
          </div>

          <Link to="/" className="text-sm text-blue-500 hover:text-blue-600 font-medium">
            Ana sayfaya dön
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {shownPosts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-10 text-center shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                {activeTab === 'saved' ? 'Henüz kaydedilen gönderi yok' : 'Henüz gönderi yok'}
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {activeTab === 'saved'
                  ? 'Beğendiğin gönderileri kaydederek burada görebilirsin.'
                  : 'Profil şu an sessiz.'}
              </p>
            </div>
          ) : (
            shownPosts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onEdit={() => onEditPost(post)}
              />
            ))
          )}
        </div>
      </section>
    </div>
  )
}