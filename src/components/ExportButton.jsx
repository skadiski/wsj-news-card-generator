import { useState } from 'react'
import { exportToImage } from '../utils/exportImage'

function ExportButton({ targetRef, filename = 'news-card' }) {
  const [status, setStatus] = useState('idle') // idle, loading, success, error

  const handleExport = async () => {
    if (!targetRef.current) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2000)
      return
    }

    setStatus('loading')
    try {
      await exportToImage(targetRef.current, filename)
      setStatus('success')
      setTimeout(() => setStatus('idle'), 2000)
    } catch (error) {
      console.error('Export failed:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2000)
    }
  }

  const buttonStyles = {
    idle: 'bg-wsj-gold hover:bg-wsj-gold-dark text-white',
    loading: 'bg-wsj-gold/70 text-white cursor-wait',
    success: 'bg-green-600 text-white',
    error: 'bg-red-500 text-white'
  }

  return (
    <button
      onClick={handleExport}
      disabled={status === 'loading'}
      className={`
        flex items-center gap-2 px-6 py-3 font-medium
        transition-all duration-300 ease-out
        active:scale-95
        disabled:cursor-not-allowed
        shadow-md hover:shadow-lg
        ${buttonStyles[status]}
      `}
    >
      {status === 'idle' && (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export as PNG</span>
        </>
      )}

      {status === 'loading' && (
        <>
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Exporting...</span>
        </>
      )}

      {status === 'success' && (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>Downloaded!</span>
        </>
      )}

      {status === 'error' && (
        <>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span>Export Failed</span>
        </>
      )}
    </button>
  )
}

export default ExportButton
