import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('devboard_user')
    return saved ? JSON.parse(saved) : null
  })

  function persistUser(updatedUser) {
    const users = JSON.parse(localStorage.getItem('devboard_users') || '[]')
    localStorage.setItem(
      'devboard_users',
      JSON.stringify(users.map(u => (u.id === updatedUser.id ? updatedUser : u)))
    )
    localStorage.setItem('devboard_user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  function register(username, password) {
    const users = JSON.parse(localStorage.getItem('devboard_users') || '[]')

    if (users.find(u => u.username === username)) {
      return { error: 'Bu kullanıcı adı zaten alınmış.' }
    }

    const newUser = {
      id: Date.now(),
      username,
      password,
      avatar: username.slice(0, 2).toUpperCase(),
      bio: '',
      joinDate: new Date().toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      savedPosts: [],
    }

    localStorage.setItem('devboard_users', JSON.stringify([...users, newUser]))
    localStorage.setItem('devboard_user', JSON.stringify(newUser))
    setUser(newUser)

    return { success: true }
  }

  function login(username, password) {
    const users = JSON.parse(localStorage.getItem('devboard_users') || '[]')
    const found = users.find(u => u.username === username && u.password === password)

    if (!found) {
      return { error: 'Kullanıcı adı veya şifre hatalı.' }
    }

    const normalizedUser = {
      ...found,
      savedPosts: Array.isArray(found.savedPosts) ? found.savedPosts : [],
    }

    localStorage.setItem('devboard_user', JSON.stringify(normalizedUser))
    setUser(normalizedUser)
    return { success: true }
  }

  function logout() {
    localStorage.removeItem('devboard_user')
    setUser(null)
  }

  function updateProfile(bio) {
    if (!user) return
    persistUser({ ...user, bio })
  }

  function toggleSavePost(postId) {
    if (!user) return { error: 'Giriş yapmalısın.' }

    const alreadySaved = (user.savedPosts || []).includes(postId)

    const updatedUser = {
      ...user,
      savedPosts: alreadySaved
        ? user.savedPosts.filter(id => id !== postId)
        : [...(user.savedPosts || []), postId],
    }

    persistUser(updatedUser)

    return { saved: !alreadySaved }
  }

  function isPostSaved(postId) {
    if (!user) return false
    return (user.savedPosts || []).includes(postId)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        updateProfile,
        toggleSavePost,
        isPostSaved,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}