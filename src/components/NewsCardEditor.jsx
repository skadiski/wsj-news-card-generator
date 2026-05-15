import { useState, useRef } from 'react'
import NewsCard from './NewsCard'

// 预设模板
const templates = [
  {
    id: 'markets',
    name: 'Markets',
    icon: '📈',
    color: '#1a5f7a',
    data: {
      category: 'Markets',
      title: 'Stocks Rally as Fed Signals Rate Cuts on the Horizon',
      subtitle: 'S&P 500 reaches new highs amid optimistic economic outlook',
      content: 'Major stock indices surged Wednesday after Federal Reserve officials indicated that interest rate cuts could begin sooner than expected. Investors reacted positively to the central bank\'s dovish stance on monetary policy.',
      author: 'Sarah Chen',
      source: 'The Wall Street Journal',
      date: new Date().toISOString().split('T')[0],
      imageUrl: ''
    }
  },
  {
    id: 'politics',
    name: 'Politics',
    icon: '🏛️',
    color: '#8b4513',
    data: {
      category: 'Politics',
      title: 'Congress Passes Landmark Infrastructure Bill After Months of Debate',
      subtitle: 'Bipartisan agreement delivers $1.2 trillion for roads, bridges and broadband',
      content: 'The Senate approved the sweeping infrastructure package with overwhelming bipartisan support, marking a significant legislative victory. The bill allocates funds for rebuilding America\'s aging infrastructure.',
      author: 'Michael Thompson',
      source: 'The Wall Street Journal',
      date: new Date().toISOString().split('T')[0],
      imageUrl: ''
    }
  },
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    color: '#4a5568',
    data: {
      category: 'Technology',
      title: 'AI Revolution Transforms Healthcare Diagnostics',
      subtitle: 'New machine learning models achieve 99% accuracy in early disease detection',
      content: 'Tech giants and healthcare providers are partnering to deploy artificial intelligence systems that can diagnose diseases years before symptoms appear. The breakthrough could save millions of lives annually.',
      author: 'Emily Watson',
      source: 'The Wall Street Journal',
      date: new Date().toISOString().split('T')[0],
      imageUrl: ''
    }
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    icon: '✨',
    color: '#c4a000',
    data: {
      category: 'Lifestyle',
      title: 'The New Science of Sleep: Why Quality Matters More Than Quantity',
      subtitle: 'Researchers discover the key to restorative rest isn\'t just hours in bed',
      content: 'A groundbreaking study reveals that sleep architecture—the pattern of sleep stages—matters more than total sleep time. Experts recommend new strategies for optimizing your nightly routine.',
      author: 'Dr. Jessica Miller',
      source: 'The Wall Street Journal',
      date: new Date().toISOString().split('T')[0],
      imageUrl: ''
    }
  },
  {
    id: 'world',
    name: 'World',
    icon: '🌍',
    color: '#2d5016',
    data: {
      category: 'World',
      title: 'Historic Climate Agreement Reached at Global Summit',
      subtitle: '195 nations commit to ambitious carbon reduction targets by 2035',
      content: 'World leaders announced a unprecedented agreement to combat climate change, pledging significant cuts in greenhouse gas emissions. The deal includes financial support for developing nations.',
      author: 'David Park',
      source: 'The Wall Street Journal',
      date: new Date().toISOString().split('T')[0],
      imageUrl: ''
    }
  }
]

function NewsCardEditor({ cardData, onInputChange, cardRef }) {
  const [isDragging, setIsDragging] = useState(false)
  const [activeTemplate, setActiveTemplate] = useState(null)
  const fileInputRef = useRef(null)

  const applyTemplate = (template) => {
    setActiveTemplate(template.id)
    Object.entries(template.data).forEach(([key, value]) => {
      const event = {
        target: {
          name: key,
          value: value
        }
      }
      onInputChange(event)
    })
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      processImage(file)
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      processImage(file)
    }
  }

  const processImage = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const event = {
        target: {
          name: 'imageUrl',
          value: e.target.result
        }
      }
      onInputChange(event)
    }
    reader.readAsDataURL(file)
  }

  const clearImage = () => {
    const event = {
      target: {
        name: 'imageUrl',
        value: ''
      }
    }
    onInputChange(event)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* 左侧表单区域 */}
      <div className="lg:w-1/2 space-y-5">
        {/* 模板选择器 */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-wsj-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            <span className="text-sm font-medium text-wsj-text-light">Quick Templates</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => applyTemplate(template)}
                className={`
                  flex items-center gap-2 px-4 py-2 text-sm font-medium
                  border transition-all duration-200
                  ${activeTemplate === template.id
                    ? 'border-wsj-gold bg-wsj-gold/10 text-wsj-gold'
                    : 'border-wsj-border text-wsj-text-muted hover:border-wsj-gold/50 hover:text-wsj-text'
                  }
                `}
              >
                <span>{template.icon}</span>
                <span>{template.name}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-wsj-text-muted mt-2">
            Click a template to quickly fill the form with sample content
          </p>
        </div>

        <div className="w-full h-px bg-wsj-border" />
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-wsj-gold" />
          <h2 className="font-serif text-xl text-wsj-text">Edit News Card</h2>
        </div>

        {/* 分类 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Category
          </label>
          <input
            type="text"
            name="category"
            value={cardData.category}
            onChange={onInputChange}
            placeholder="e.g. Markets, Politics, Technology"
            className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
          />
        </div>

        {/* 标题 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Headline <span className="text-wsj-gold">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={cardData.title}
            onChange={onInputChange}
            placeholder="Enter your headline..."
            className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
          />
        </div>

        {/* 副标题 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Subtitle
          </label>
          <input
            type="text"
            name="subtitle"
            value={cardData.subtitle}
            onChange={onInputChange}
            placeholder="Optional subtitle or deck..."
            className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
          />
        </div>

        {/* 摘要 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Summary
          </label>
          <textarea
            name="content"
            value={cardData.content}
            onChange={onInputChange}
            placeholder="Enter article summary..."
            rows={4}
            className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors resize-none"
          />
        </div>

        {/* 作者和日期 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-wsj-text-light mb-2">
              Author
            </label>
            <input
              type="text"
              name="author"
              value={cardData.author}
              onChange={onInputChange}
              placeholder="Author name"
              className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-wsj-text-light mb-2">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={cardData.date}
              onChange={onInputChange}
              className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
            />
          </div>
        </div>

        {/* 图片上传 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Feature Image
          </label>
          <div
            className={`relative border-2 border-dashed transition-colors cursor-pointer ${
              isDragging
                ? 'border-wsj-gold bg-wsj-gold/5'
                : 'border-wsj-border hover:border-wsj-gold/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            {cardData.imageUrl ? (
              <div className="relative p-2">
                <img
                  src={cardData.imageUrl}
                  alt="Preview"
                  className="w-full h-32 object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    clearImage()
                  }}
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white text-wsj-text-muted hover:text-red-500 p-1 rounded transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="py-8 text-center">
                <svg className="w-10 h-10 mx-auto text-wsj-text-muted mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-wsj-text-muted">
                  Drag & drop or click to upload
                </p>
                <p className="text-xs text-wsj-text-muted mt-1">
                  PNG, JPG up to 10MB
                </p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>

        {/* 来源 */}
        <div>
          <label className="block text-sm font-medium text-wsj-text-light mb-2">
            Source
          </label>
          <input
            type="text"
            name="source"
            value={cardData.source}
            onChange={onInputChange}
            placeholder="Publication name"
            className="w-full px-4 py-2.5 border border-wsj-border rounded-none focus:outline-none focus:border-wsj-gold focus:ring-1 focus:ring-wsj-gold/20 transition-colors"
          />
        </div>
      </div>

      {/* 右侧预览区域 */}
      <div className="lg:w-1/2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-wsj-gold" />
          <h2 className="font-serif text-xl text-wsj-text">Preview</h2>
        </div>

        <div className="sticky top-4">
          <div
            className="overflow-hidden rounded-lg shadow-wsj-card bg-white"
            style={{ width: '100%', aspectRatio: '1200/630' }}
          >
            <div
              className="origin-top-left w-[1200px] h-[630px]"
              style={{ transform: 'scale(0.39)', transformOrigin: 'top left' }}
            >
              <NewsCard ref={cardRef} {...cardData} />
            </div>
          </div>
          <p className="text-xs text-wsj-text-muted text-center mt-3">
            Export size: 1200 × 630px
          </p>
        </div>
      </div>
    </div>
  )
}

export default NewsCardEditor
