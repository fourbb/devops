import { Routes, Route } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import PostForm from './components/PostForm'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import { useAuth } from './context/AuthContext'
import { usePosts } from './context/PostsContext'
import { useNotifications } from './context/NotificationsContext'

export default function App() {
  const { user } = useAuth()
  const { posts, addPost, editPost } = usePosts()
  const { addNotification } = useNotifications()

  const [showForm, setShowForm] = useState(false)
  const [editPostData, setEditPostData] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('devboard_dark_mode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('devboard_dark_mode', JSON.stringify(darkMode))
  }, [darkMode])

  const totalPosts = useMemo(() => posts?.length || 0, [posts])

  function handleOpenNewPost() {
    if (!user) return
    setEditPostData(null)
    setShowForm(true)
  }

  function handleEditPost(post) {
    setEditPostData(post)
    setShowForm(true)
  }

  function handleSubmitPost(data) {
    if (!user) return

    if (editPostData) {
      editPost(data)

      addNotification({
        title: 'Gönderi güncellendi',
        message: `"${data.title}" başlıklı gönderi güncellendi.`,
        type: 'success',
        link: `/post/${data.id}`,
      })
    } else {
      const createdPost = addPost(data, user)

      addNotification({
        title: 'Yeni gönderi oluşturuldu',
        message: `"${createdPost.title}" başlıklı yeni bir gönderi paylaşıldı.`,
        type: 'success',
        link: `/post/${createdPost.id}`,
      })
    }

    setShowForm(false)
    setEditPostData(null)
  }

  function handleCloseForm() {
    setShowForm(false)
    setEditPostData(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar
        onNewPost={handleOpenNewPost}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route path="/" element={<Home onEditPost={handleEditPost} totalPosts={totalPosts} />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/profile/:username" element={<Profile onEditPost={handleEditPost} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {showForm && (
        <PostForm
          initial={editPostData}
          onSubmit={handleSubmitPost}
          onClose={handleCloseForm}
        />
      )}
    </div>
  )
}