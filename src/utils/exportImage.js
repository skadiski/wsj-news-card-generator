import html2canvas from 'html2canvas'

export async function exportToImage(element, filename = 'news-card') {
  if (!element) {
    throw new Error('No element to export')
  }

  // 获取元素的原始尺寸
  const originalWidth = element.offsetWidth
  const originalHeight = element.offsetHeight

  // 创建一个临时的克隆元素，避免影响页面显示
  const clone = element.cloneNode(true)
  clone.style.position = 'absolute'
  clone.style.left = '-9999px'
  clone.style.top = '0'
  clone.style.transform = 'none'
  clone.style.width = `${originalWidth}px`
  clone.style.height = `${originalHeight}px`
  document.body.appendChild(clone)

  try {
    const canvas = await html2canvas(clone, {
      width: originalWidth,
      height: originalHeight,
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      allowTaint: true,
      logging: false,
      imageTimeout: 15000,
      removeContainer: true,
    })

    const link = document.createElement('a')
    link.download = `${filename}.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  } finally {
    // 清理克隆的元素
    document.body.removeChild(clone)
  }
}
