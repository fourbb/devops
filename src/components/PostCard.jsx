import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { useNotifications } from '../context/NotificationsContext'

export const TAG_COLORS = {
  React: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  JavaScript: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
  CSS: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400',
  Tailwind: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-400',
  'Node.js': 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
  İpucu: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  Soru: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400',
  Kaynak: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-400',
}

const CATEGORY_COLORS = {
  Soru: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  İpucu: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  Kaynak: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300',
  Tartışma: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300',
}

export default function PostCard({ post, onEdit }) {
  const { user, toggleSavePost, isPostSaved } = useAuth()
  const { toggleUpvote, deletePost } = usePosts()
  const { showToast } = useToast()
  const { addNotification } = useNotifications()
  const [deleting, setDeleting] = useState(false)

  const isOwner = user && user.id === post.authorId
  const upvoted = user ? (post.upvotedBy || []).includes(user.id) : false
  const saved = isPostSaved(post.id)

  function handleDelete() {
    const confirmed = window.confirm('Bu gönderiyi silmek istediğine emin misin?')
    if (!confirmed) return

    setDeleting(true)
    setTimeout(() => {
      deletePost(post.id)
      addNotification({
        title: 'Gönderi silindi',
        message: `"${post.title}" kaldırıldı.`,
        type: 'info',
      })
      showToast('Gönderi silindi.', 'success')
    }, 300)
  }

  function handleUpvote() {
    if (!user) {
      showToast('Oy vermek için giriş yapmalısın.', 'error')
      return
    }

    toggleUpvote(post.id, user.id)

    addNotification({
      title: upvoted ? 'Oy geri çekildi' : 'Gönderiye oy verildi',
      message: `"${post.title}" için oy durumu güncellendi.`,
      type: 'info',
      link: `/post/${post.id}`,
    })
  }

  function handleSave() {
    if (!user) {
      showToast('Gönderi kaydetmek için giriş yapmalısın.', 'error')
      return
    }

    const result = toggleSavePost(post.id)

    addNotification({
      title: result?.saved ? 'Gönderi kaydedildi' : 'Kayıttan çıkarıldı',
      message: `"${post.title}" için kayıt durumu güncellendi.`,
      type: 'info',
      link: `/post/${post.id}`,
    })

    if (result?.saved) {
      showToast('Gönderi kaydedildi.', 'success')
    } else {
      showToast('Gönderi kayıtlardan çıkarıldı.', 'success')
    }
  }

  return (
    <div className={`group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm ${deleting ? 'opacity-0 scale-95 pointer-events-none' : ''}`}>
      <div className="flex justify-between items-start gap-3 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${CATEGORY_COLORS[post.category] || CATEGORY_COLORS['Tartışma']}`}>
              {post.category || 'Tartışma'}
            </span>

            {post.attachment && (
              <span className="text-[11px] px-2.5 py-1 rounded-full font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {post.attachment.kind === 'image' ? 'Görsel ekli' : 'Dosya ekli'}
              </span>
            )}
          </div>

          <Link
            to={`/post/${post.id}`}
            className="font-semibold text-gray-900 dark:text-white text-sm leading-snug hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {post.title}
          </Link>
        </div>

        {isOwner && (
          <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={onEdit}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-950 text-gray-400 hover:text-blue-500"
            >
              Düzenle
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-950 text-gray-400 hover:text-red-400"
            >
              Sil
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
        {post.content}
      </p>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={handleUpvote}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
            upvoted
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-blue-300 hover:text-blue-500'
          }`}
        >
          ▲ {post.upvotes}
        </button>

        <button
          onClick={handleSave}
          className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
            saved
              ? 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-900'
              : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:text-amber-500 hover:border-amber-300'
          }`}
        >
          {saved ? 'Kaydedildi' : 'Kaydet'}
        </button>

        <Link
          to={`/post/${post.id}`}
          className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-blue-500 hover:border-blue-300"
        >
          {(post.comments || []).length} yorum
        </Link>

        <div className="flex gap-1.5 flex-wrap">
          {(post.tags || []).map(tag => (
            <span
              key={tag}
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="ml-auto text-xs text-gray-300 dark:text-gray-600 shrink-0">
          {post.author} · {post.date}
        </span>
      </div>
    </div>
  )
}