import { useState, useRef } from 'react'
import NewsCard from './components/NewsCard'
import NewsCardEditor from './components/NewsCardEditor'
import ExportButton from './components/ExportButton'

function App() {
  const cardRef = useRef(null)
  const [cardData, setCardData] = useState({
    title: '',
    subtitle: '',
    content: '',
    author: '',
    category: '',
    source: 'The Wall Street Journal',
    date: new Date().toISOString().split('T')[0],
    imageUrl: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setCardData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen bg-wsj-bg-secondary">
      {/* Header */}
      <header className="bg-white border-b border-wsj-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-wsj-gold" />
              <div>
                <h1 className="font-serif text-2xl text-wsj-text">
                  WSJ News Card Generator
                </h1>
                <p className="text-xs text-wsj-text-muted tracking-wide">
                  Create professional news cards in WSJ style
                </p>
              </div>
            </div>
            <ExportButton targetRef={cardRef} filename="wsj-news-card" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <NewsCardEditor
          cardData={cardData}
          onInputChange={handleInputChange}
          cardRef={cardRef}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-wsj-border bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-center text-xs text-wsj-text-muted">
            Export high-quality PNG images for social media sharing
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
