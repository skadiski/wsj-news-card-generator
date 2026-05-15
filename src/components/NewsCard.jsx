import { forwardRef } from 'react'

const NewsCard = forwardRef(function NewsCard({
  title,
  subtitle,
  content,
  author,
  date,
  category,
  imageUrl,
  source = 'The Wall Street Journal'
}, ref) {
  const formatDate = (dateString) => {
    if (!dateString) return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <article
      ref={ref}
      className="bg-white relative overflow-hidden"
      style={{ width: '1200px', height: '630px' }}
    >
      {/* 顶部金色装饰线 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-wsj-gold" />

      {/* 主内容区域 */}
      <div className={`h-full flex ${imageUrl ? 'flex-row' : 'flex-col'}`}>
        {/* 文字内容 */}
        <div className={`${imageUrl ? 'w-3/5 p-10' : 'w-full px-16 py-10'} flex flex-col justify-between`}>
          {/* 顶部信息 */}
          <div>
            {/* 来源和分类 */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-wsj-gold text-sm font-semibold tracking-widest uppercase">
                {source}
              </p>
              {category && (
                <span className="text-xs text-wsj-text-muted border border-wsj-border px-3 py-1 uppercase tracking-wider">
                  {category}
                </span>
              )}
            </div>

            {/* 金色装饰线 */}
            <div className="w-16 h-0.5 bg-wsj-gold mb-6" />

            {/* 大标题 */}
            <h1 className="font-serif text-4xl leading-tight text-wsj-text mb-3" style={{ fontWeight: 500 }}>
              {title || 'Breaking News Headline'}
            </h1>

            {/* 副标题 */}
            {subtitle && (
              <h2 className="font-serif text-xl text-wsj-text-light italic mb-4" style={{ fontWeight: 400 }}>
                {subtitle}
              </h2>
            )}

            {/* 正文摘要 */}
            <p className="text-wsj-text-light text-base leading-relaxed line-clamp-3">
              {content || 'Enter your news content here. This is a preview of the article that will capture the reader\'s attention.'}
            </p>
          </div>

          {/* 底部信息 */}
          <div className="mt-6">
            {/* 金色装饰线 */}
            <div className="w-full h-px bg-wsj-border mb-4" />

            {/* 作者和日期 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-wsj-gold mr-2">By</span>
                <span className="text-wsj-text font-medium">
                  {author || 'Staff Reporter'}
                </span>
              </div>
              <time className="text-wsj-text-muted text-sm">
                {formatDate(date)}
              </time>
            </div>
          </div>
        </div>

        {/* 特色图片 */}
        {imageUrl && (
          <div className="w-2/5 h-full relative">
            <img
              src={imageUrl}
              alt=""
              className="w-full h-full object-cover"
            />
            {/* 图片底部金色装饰 */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-wsj-gold/30 to-transparent" />
          </div>
        )}
      </div>

      {/* 底部金色装饰线 */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-wsj-gold/50" />

      {/* 左侧金色竖线装饰 */}
      <div className="absolute left-0 top-4 bottom-4 w-0.5 bg-wsj-gold/30" />
    </article>
  )
})

export default NewsCard
