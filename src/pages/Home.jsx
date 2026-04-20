import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'

const CATEGORY_OPTIONS = ['Tümü', 'Soru', 'İpucu', 'Kaynak', 'Tartışma']

export default function Home({ onEditPost, totalPosts = 0 }) {
  const { user } = useAuth()
  const { posts } = usePosts()

  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState(null)
  const [sortBy, setSortBy] = useState('new')
  const [activeCategory, setActiveCategory] = useState('Tümü')
  const [onlyMine, setOnlyMine] = useState(false)

  const allTags = useMemo(() => {
    return [...new Set((posts || []).flatMap(post => post.tags || []))]
  }, [posts])

  const totalComments = useMemo(() => {
    return (posts || []).reduce((sum, post) => sum + ((post.comments || []).length), 0)
  }, [posts])

  const mostPopularCategory = useMemo(() => {
    const counts = (posts || []).reduce((acc, post) => {
      const key = post.category || 'Tartışma'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1])
    return sorted[0]?.[0] || '—'
  }, [posts])

  const myPostsCount = useMemo(() => {
    if (!user) return 0
    return (posts || []).filter(post => post.authorId === user.id).length
  }, [posts, user])

  const filteredPosts = useMemo(() => {
    return [...(posts || [])]
      .filter(post => {
        const q = search.trim().toLowerCase()

        const matchesSearch =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.content.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q)

        const matchesTag = activeTag ? (post.tags || []).includes(activeTag) : true
        const matchesCategory =
          activeCategory === 'Tümü' ? true : (post.category || 'Tartışma') === activeCategory
        const matchesMine = onlyMine ? (user ? post.authorId === user.id : false) : true

        return matchesSearch && matchesTag && matchesCategory && matchesMine
      })
      .sort((a, b) => {
        if (sortBy === 'top') return b.upvotes - a.upvotes
        if (sortBy === 'comments') return (b.comments?.length || 0) - (a.comments?.length || 0)
        return b.id - a.id
      })
  }, [posts, search, activeTag, sortBy, activeCategory, onlyMine, user])

  const trendingPost = useMemo(() => {
    if (!posts?.length) return null
    return [...posts].sort((a, b) => b.upvotes - a.upvotes)[0]
  }, [posts])

  const newestPost = useMemo(() => {
    if (!posts?.length) return null
    return [...posts].sort((a, b) => b.id - a.id)[0]
  }, [posts])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <section className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8 shadow-sm mb-8">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-50 via-transparent to-purple-50 dark:from-blue-950/40 dark:to-purple-950/30" />

        <div className="relative grid lg:grid-cols-[1.4fr_0.9fr] gap-6 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-semibold border border-blue-100 dark:border-blue-900 mb-4">
              DevBoard • Modern Community Feed
            </div>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              Geliştiriciler için modern paylaşım alanı
            </h1>

            <p className="mt-4 text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
              Soru sor, ipucu paylaş, teknik içerik üret. Şu noktada proje artık düz CRUD değil; baya derli toplu bir platform havası vermeye başladı.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {user ? (
                <Link
                  to={`/profile/${user.username}`}
                  className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium"
                >
                  Profilime git
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium"
                >
                  Topluluğa katıl
                </Link>
              )}

              <a
                href="#feed"
                className="px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 text-sm font-medium"
              >
                Akışı incele
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Toplam gönderi</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{totalPosts}</h3>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Toplam yorum</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{totalComments}</h3>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Popüler kategori</p>
              <h3 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">{mostPopularCategory}</h3>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
              <p className="text-xs text-gray-400 dark:text-gray-500">Benim gönderilerim</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{myPostsCount}</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">Öne çıkan gönderi</p>
          {trendingPost ? (
            <>
              <Link
                to={`/post/${trendingPost.id}`}
                className="block text-sm font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
              >
                {trendingPost.title}
              </Link>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {trendingPost.upvotes} oy aldı
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">Henüz veri yok.</p>
          )}
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">Son eklenen gönderi</p>
          {newestPost ? (
            <>
              <Link
                to={`/post/${newestPost.id}`}
                className="block text-sm font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
              >
                {newestPost.title}
              </Link>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {newestPost.author} tarafından paylaşıldı
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">Henüz veri yok.</p>
          )}
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">Kısa sistem özeti</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-6">
            {user
              ? `${user.username}, toplulukta aktif görünüyorsun. İstersen filtreleri kullanıp sadece kendi içeriklerine odaklanabilirsin.`
              : 'Giriş yapan kullanıcılar gönderi paylaşabilir, oy verebilir, yorum yapabilir ve içerikleri kaydedebilir.'}
          </p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[240px_1fr] gap-6" id="feed">
        <aside className="hidden lg:block">
          <div className="sticky top-20 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                Sıralama
              </p>
              <div className="space-y-1">
                {[
                  ['new', 'En yeni'],
                  ['top', 'En popüler'],
                  ['comments', 'En çok yorum'],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setSortBy(value)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                      sortBy === value
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                Kategori
              </p>
              <div className="space-y-1">
                {CATEGORY_OPTIONS.map(category => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                      activeCategory === category
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <button
                onClick={() => setOnlyMine(v => !v)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm border ${
                  onlyMine
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Sadece benim gönderilerim
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                Etiketler
              </p>

              <div className="space-y-1">
                <button
                  onClick={() => setActiveTag(null)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                    !activeTag
                      ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  Tümü
                  <span className="float-right text-xs opacity-60">{(posts || []).length}</span>
                </button>

                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                      activeTag === tag
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {tag}
                    <span className="float-right text-xs opacity-60">
                      {(posts || []).filter(post => (post.tags || []).includes(tag)).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-5 space-y-3">
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Başlık, içerik veya yazar ara..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl pl-10 pr-4 py-3 text-sm text-gray-800 dark:text-gray-200 outline-none focus:border-blue-400 dark:focus:border-blue-600 shadow-sm"
              />
            </div>

            <div className="flex gap-2 flex-wrap lg:hidden">
              {CATEGORY_OPTIONS.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                    activeCategory === category
                      ? 'bg-blue-100 text-blue-700 border-blue-300'
                      : 'bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}

              <button
                onClick={() => setOnlyMine(v => !v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                  onlyMine
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700'
                }`}
              >
                Benimkiler
              </button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 mb-5 lg:hidden scrollbar-none">
            <button
              onClick={() => setActiveTag(null)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${
                !activeTag
                  ? 'bg-blue-100 text-blue-700 border-blue-300'
                  : 'bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700'
              }`}
            >
              Tümü
            </button>

            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${
                  activeTag === tag
                    ? 'bg-blue-100 text-blue-700 border-blue-300'
                    : 'bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Topluluk akışı</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {filteredPosts.length} gönderi görüntüleniyor
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {filteredPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-10 text-center shadow-sm">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  Gönderi bulunamadı
                </h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Filtreleri değiştirip tekrar dene.
                </p>
              </div>
            ) : (
              filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={() => onEditPost(post)}
                />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  )
}