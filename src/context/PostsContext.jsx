import { createContext, useContext, useState } from 'react'

const PostsContext = createContext(null)

const SAMPLE_POSTS = [
  {
    id: 1,
    title: 'useEffect temizleme fonksiyonu ne zaman gerekli?',
    content:
      'Event listener veya subscription açtığında return ile temizlemelisin. Özellikle WebSocket veya setInterval kullanıyorsan cleanup önemlidir.',
    tags: ['React', 'JavaScript'],
    category: 'İpucu',
    upvotes: 24,
    upvotedBy: [],
    authorId: 0,
    author: 'berke_dev',
    date: '20 Nis 2026',
    attachment: null,
    comments: [
      {
        id: 101,
        authorId: 0,
        author: 'ali_dev',
        avatar: 'AL',
        text: 'Güzel özet olmuş.',
        date: '20 Nis 2026',
      },
    ],
  },
  {
    id: 2,
    title: 'Tailwind ile dark mode implementasyonu',
    content:
      'Tailwind’de class tabanlı dark mode yapıp html etiketine dark class ekleyerek manuel kontrol sağlayabilirsin.',
    tags: ['CSS', 'Tailwind'],
    category: 'Kaynak',
    upvotes: 17,
    upvotedBy: [],
    authorId: 0,
    author: 'berke_dev',
    date: '19 Nis 2026',
    attachment: null,
    comments: [],
  },
  {
    id: 3,
    title: 'JavaScript’te Promise ve async/await farkı nedir?',
    content:
      'İkisi de asenkron işlemleri yönetir. async/await genelde daha okunabilir kod üretir.',
    tags: ['JavaScript'],
    category: 'Soru',
    upvotes: 9,
    upvotedBy: [],
    authorId: 0,
    author: 'berke_dev',
    date: '18 Nis 2026',
    attachment: null,
    comments: [],
  },
]

function normalizeAttachment(attachment) {
  if (!attachment || typeof attachment !== 'object') return null

  return {
    name: attachment.name ?? 'dosya',
    type: attachment.type ?? 'application/octet-stream',
    size: typeof attachment.size === 'number' ? attachment.size : 0,
    dataUrl: attachment.dataUrl ?? '',
    kind: attachment.kind ?? 'file',
  }
}

function normalizePost(post) {
  return {
    id: post.id ?? Date.now(),
    title: post.title ?? '',
    content: post.content ?? '',
    tags: Array.isArray(post.tags) ? post.tags : [],
    category: post.category ?? 'Tartışma',
    upvotes: typeof post.upvotes === 'number' ? post.upvotes : 0,
    upvotedBy: Array.isArray(post.upvotedBy) ? post.upvotedBy : [],
    authorId: post.authorId ?? 0,
    author: post.author ?? 'unknown',
    date: post.date ?? '',
    attachment: normalizeAttachment(post.attachment),
    comments: Array.isArray(post.comments) ? post.comments : [],
  }
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('devboard_posts')
      if (!saved) return SAMPLE_POSTS
      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) ? parsed.map(normalizePost) : SAMPLE_POSTS
    } catch {
      return SAMPLE_POSTS
    }
  })

  function save(updated) {
    setPosts(updated)
    localStorage.setItem('devboard_posts', JSON.stringify(updated))
  }

  function addPost(data, user) {
    const newPost = normalizePost({
      ...data,
      id: Date.now(),
      upvotes: 0,
      upvotedBy: [],
      authorId: user.id,
      author: user.username,
      date: new Date().toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      comments: [],
    })

    save([newPost, ...posts])
    return newPost
  }

  function editPost(data) {
    save(posts.map(p => (p.id === data.id ? normalizePost({ ...p, ...data }) : p)))
  }

  function deletePost(id) {
    save(posts.filter(p => p.id !== id))
  }

  function toggleUpvote(postId, userId) {
    save(
      posts.map(p => {
        if (p.id !== postId) return p

        const already = p.upvotedBy.includes(userId)

        return {
          ...p,
          upvotes: already ? p.upvotes - 1 : p.upvotes + 1,
          upvotedBy: already
            ? p.upvotedBy.filter(id => id !== userId)
            : [...p.upvotedBy, userId],
        }
      })
    )
  }

  function addComment(postId, text, user) {
    save(
      posts.map(p => {
        if (p.id !== postId) return p

        const comment = {
          id: Date.now(),
          authorId: user.id,
          author: user.username,
          avatar: user.avatar,
          text,
          date: new Date().toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        }

        return { ...p, comments: [...p.comments, comment] }
      })
    )
  }

  function deleteComment(postId, commentId) {
    save(
      posts.map(p => {
        if (p.id !== postId) return p
        return { ...p, comments: p.comments.filter(c => c.id !== commentId) }
      })
    )
  }

  return (
    <PostsContext.Provider
      value={{
        posts,
        addPost,
        editPost,
        deletePost,
        toggleUpvote,
        addComment,
        deleteComment,
      }}
    >
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  return useContext(PostsContext)
}