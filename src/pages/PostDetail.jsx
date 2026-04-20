import { Link, useParams } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usePosts } from '../context/PostsContext'
import { TAG_COLORS } from '../components/PostCard'
import { useToast } from '../context/ToastContext'
import MarkdownRenderer from '../components/MarkdownRenderer'
import { useNotifications } from '../context/NotificationsContext'

export default function PostDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { posts, addComment, deleteComment, toggleUpvote } = usePosts()
  const { showToast } = useToast()
  const { addNotification } = useNotifications()
  const [commentText, setCommentText] = useState('')

  const post = useMemo(() => {
    return posts.find(item => String(item.id) === String(id))
  }, [posts, id])

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gönderi bulunamadı</h1>
          <Link to="/" className="inline-flex mt-5 px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium">
            Ana sayfaya dön
          </Link>
        </div>
      </div>
    )
  }

  const upvoted = user ? (post.upvotedBy || []).includes(user.id) : false

  function handleAddComment(e) {
    e.preventDefault()

    if (!user) {
      showToast('Yorum yapmak için giriş yapmalısın.', 'error')
      return
    }

    const cleanComment = commentText.trim()

    if (!cleanComment) {
      showToast('Boş yorum gönderemezsin.', 'error')
      return
    }
    addComment(post.id, cleanComment, user)
    addNotification({
      title: 'Yeni yorum eklendi',
      message: `"${post.title}" gönderisine yorum yaptın.`,
      type: 'success',
      link: `/post/${post.id}`,
    })
    setCommentText('')
    showToast('Yorum eklendi.', 'success')
  }

  function handleDeleteComment(commentId) {
    deleteComment(post.id, commentId)
    addNotification({
      title: 'Yorum silindi',
      message: `"${post.title}" gönderisindeki yorum kaldırıldı.`,
      type: 'info',
      link: `/post/${post.id}`,
    })
    showToast('Yorum silindi.', 'success')
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-5">
        <Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600">
          ← Ana sayfaya dön
        </Link>
      </div>

      <article className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium text-blue-500 dark:text-blue-400 mb-2">Post Detail</p>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
              {post.title}
            </h1>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {post.author} · {post.date}
            </p>
          </div>

          <button
            onClick={() => user && toggleUpvote(post.id, user.id)}
            className={`shrink-0 flex items-center gap-2 text-sm px-4 py-2 rounded-xl border font-medium ${
              upvoted
                ? 'bg-blue-500 text-white border-blue-500'
                : 'bg-white dark:bg-gray-950 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'
            } ${!user ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            ▲ {post.upvotes}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {(post.tags || []).map(tag => (
            <span
              key={tag}
              className={`text-xs px-3 py-1 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 p-5">
          <MarkdownRenderer content={post.content} />
        </div>

        {post.attachment && (
          <div className="mt-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Ekli içerik
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {post.attachment.name} • {(post.attachment.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <a
                href={post.attachment.dataUrl}
                download={post.attachment.name}
                className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium"
              >
                İndir
              </a>
            </div>

            {post.attachment.kind === 'image' ? (
              <img
                src={post.attachment.dataUrl}
                alt={post.attachment.name}
                className="max-h-[420px] w-full object-contain rounded-2xl border border-gray-200 dark:border-gray-800"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-sm text-gray-600 dark:text-gray-400">
                Bu gönderide bir dosya eki var. Yukarıdaki butondan indirebilirsin.
              </div>
            )}
          </div>
        )}
      </article>

      <section className="mt-6 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Yorumlar</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {(post.comments || []).length} yorum var
          </p>
        </div>

        {user ? (
          <form onSubmit={handleAddComment} className="mb-6">
            <textarea
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              rows={3}
              placeholder="Yorumunu yaz..."
              className="w-full bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400 resize-none"
            />
            <div className="flex justify-end mt-3">
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white text-sm font-medium"
              >
                Yorumu paylaş
              </button>
            </div>
          </form>
        ) : (
          <div className="mb-6 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-4 text-sm text-gray-500 dark:text-gray-400">
            Yorum yapmak için <Link to="/login" className="text-blue-500">giriş yap</Link>.
          </div>
        )}

        <div className="space-y-4">
          {(post.comments || []).length === 0 ? (
            <div className="rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 p-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Henüz yorum yok.</p>
            </div>
          ) : (
            post.comments.map(comment => {
              const canDelete = user && user.id === comment.authorId

              return (
                <div
                  key={comment.id}
                  className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-sm font-bold text-blue-600 dark:text-blue-400 shrink-0">
                      {comment.avatar}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {comment.author}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            {comment.date}
                          </p>
                        </div>

                        {canDelete && (
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-xs px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-500"
                          >
                            Sil
                          </button>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-6 text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>
    </div>
  )
}