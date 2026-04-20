import { useRef, useState } from 'react'
import { useToast } from '../context/ToastContext'

const TAGS = ['React', 'JavaScript', 'CSS', 'Tailwind', 'Node.js', 'İpucu', 'Soru', 'Kaynak']
const CATEGORIES = ['Soru', 'İpucu', 'Kaynak', 'Tartışma']

const TITLE_LIMIT = 80
const CONTENT_LIMIT = 500
const MAX_FILE_SIZE_MB = 2
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

export default function PostForm({ initial, onSubmit, onClose }) {
  const { showToast } = useToast()
  const fileInputRef = useRef(null)

  const [title, setTitle] = useState(initial?.title || '')
  const [content, setContent] = useState(initial?.content || '')
  const [selectedTags, setSelectedTags] = useState(initial?.tags || [])
  const [category, setCategory] = useState(initial?.category || 'Tartışma')
  const [attachment, setAttachment] = useState(initial?.attachment || null)
  const [readingFile, setReadingFile] = useState(false)

  function toggleTag(tag) {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_FILE_SIZE_BYTES) {
      showToast(`Dosya en fazla ${MAX_FILE_SIZE_MB} MB olabilir.`, 'error')
      e.target.value = ''
      return
    }

    try {
      setReadingFile(true)

      const dataUrl = await readFileAsDataUrl(file)
      const isImage = file.type.startsWith('image/')

      setAttachment({
        name: file.name,
        type: file.type,
        size: file.size,
        dataUrl,
        kind: isImage ? 'image' : 'file',
      })

      showToast('Dosya eklendi.', 'success')
    } catch {
      showToast('Dosya okunurken hata oluştu.', 'error')
    } finally {
      setReadingFile(false)
    }
  }

  function clearAttachment() {
    setAttachment(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    showToast('Ek kaldırıldı.', 'success')
  }

  function handleSubmit() {
    const cleanTitle = title.trim()
    const cleanContent = content.trim()

    if (!cleanTitle) {
      showToast('Başlık boş bırakılamaz.', 'error')
      return
    }

    if (cleanTitle.length < 5) {
      showToast('Başlık en az 5 karakter olmalı.', 'error')
      return
    }

    if (cleanTitle.length > TITLE_LIMIT) {
      showToast(`Başlık en fazla ${TITLE_LIMIT} karakter olabilir.`, 'error')
      return
    }

    if (cleanContent.length > CONTENT_LIMIT) {
      showToast(`İçerik en fazla ${CONTENT_LIMIT} karakter olabilir.`, 'error')
      return
    }

    if (readingFile) {
      showToast('Dosya hâlâ yükleniyor, bir saniye bekle.', 'error')
      return
    }

    onSubmit({
      ...(initial || {}),
      title: cleanTitle,
      content: cleanContent,
      tags: selectedTags,
      category,
      attachment,
    })

    showToast(initial ? 'Gönderi güncellendi.' : 'Yeni gönderi paylaşıldı.', 'success')
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-lg shadow-2xl border border-gray-200 dark:border-gray-800 animate-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">
            {initial ? 'Gönderiyi düzenle' : 'Yeni gönderi'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <input
              autoFocus
              maxLength={TITLE_LIMIT}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400"
              placeholder="Başlık *"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <div className="mt-1 text-right text-xs text-gray-400">
              {title.length}/{TITLE_LIMIT}
            </div>
          </div>

          <div>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400"
            >
              {CATEGORIES.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <textarea
              maxLength={CONTENT_LIMIT}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-blue-400 resize-none"
              placeholder={'İçerik\n\nMarkdown ipuçları:\n# Başlık\n## Alt başlık\n- liste\n> alıntı\n`inline code`\n```js\nconsole.log("merhaba")\n```'}
              rows={8}
              value={content}
              onChange={e => setContent(e.target.value)}
            />
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="text-xs text-gray-400">
                Markdown ve kod bloğu desteklenir.
              </p>
              <span className="text-xs text-gray-400">
                {content.length}/{CONTENT_LIMIT}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Dosya veya resim yükle
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Maksimum {MAX_FILE_SIZE_MB} MB • tek dosya
                </p>
              </div>

              <label className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium cursor-pointer">
                Dosya seç
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*,.pdf,.txt,.doc,.docx,.zip,.rar"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            {readingFile && (
              <p className="mt-3 text-sm text-blue-500">Dosya okunuyor...</p>
            )}

            {attachment && (
              <div className="mt-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {attachment.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {(attachment.size / 1024 / 1024).toFixed(2)} MB • {attachment.kind === 'image' ? 'Resim' : 'Dosya'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={clearAttachment}
                    className="text-xs px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900 text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
                  >
                    Kaldır
                  </button>
                </div>

                {attachment.kind === 'image' && (
                  <img
                    src={attachment.dataUrl}
                    alt={attachment.name}
                    className="mt-3 max-h-48 rounded-xl border border-gray-200 dark:border-gray-700 object-contain"
                  />
                )}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 font-medium">Etiket seç</p>
            <div className="flex flex-wrap gap-2">
              {TAGS.map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    selectedTags.includes(tag)
                      ? 'bg-blue-100 text-blue-700 border-blue-200'
                      : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 justify-end mt-6">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700">
            İptal
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || readingFile}
            className="px-5 py-2 text-sm bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white rounded-xl font-medium"
          >
            {initial ? 'Kaydet' : 'Paylaş'}
          </button>
        </div>
      </div>
    </div>
  )
}