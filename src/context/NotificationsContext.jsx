import { createContext, useContext, useMemo, useState } from 'react'

const NotificationsContext = createContext(null)

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('devboard_notifications')
      const parsed = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  function persist(updated) {
    setNotifications(updated)
    localStorage.setItem('devboard_notifications', JSON.stringify(updated))
  }

  function addNotification({ title, message, type = 'info', link = null }) {
    const newItem = {
      id: Date.now() + Math.random(),
      title,
      message,
      type,
      link,
      read: false,
      createdAt: new Date().toISOString(),
    }

    persist([newItem, ...notifications].slice(0, 40))
  }

  function markAllAsRead() {
    persist(notifications.map(item => ({ ...item, read: true })))
  }

  function markOneAsRead(id) {
    persist(
      notifications.map(item =>
        item.id === id ? { ...item, read: true } : item
      )
    )
  }

  function clearNotifications() {
    persist([])
  }

  const unreadCount = notifications.filter(item => !item.read).length

  const value = useMemo(() => ({
    notifications,
    unreadCount,
    addNotification,
    markAllAsRead,
    markOneAsRead,
    clearNotifications,
  }), [notifications, unreadCount])

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationsContext)
}