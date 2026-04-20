import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (username.length < 3) return setError('Kullanıcı adı en az 3 karakter olmalı.')
    if (password.length < 6) return setError('Şifre en az 6 karakter olmalı.')
    if (password !== password2) return setError('Şifreler eşleşmiyor.')

    setLoading(true)

    setTimeout(() => {
      const result = register(username, password)
      if (result.error) {
        setError(result.error)
        setLoading(false)
      } else {
        navigate('/')
      }
    }, 400)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold">
            DB
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Hesap oluştur</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">DevBoard topluluğuna katıl</p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              autoFocus
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400"
              placeholder="Kullanıcı adı"
              required
            />

            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400"
              placeholder="Şifre"
              required
            />

            <input
              type="password"
              value={password2}
              onChange={e => setPassword2(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400"
              placeholder="Şifre tekrar"
              required
            />

            {error && (
              <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3">
                <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white font-medium py-3 rounded-xl text-sm"
            >
              {loading ? 'Kayıt oluşturuluyor...' : 'Kayıt ol'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Zaten hesabın var mı? <Link to="/login" className="text-blue-500">Giriş yap</Link>
        </p>
      </div>
    </div>
  )
}