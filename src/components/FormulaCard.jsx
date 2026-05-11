import React, { useEffect, useRef, useState } from 'react'
import katex from 'katex'

const FormulaCard = ({ title, formula, description, className = '', color = 'green' }) => {
  const formulaRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  
  const colorMap = {
    green: { bg: 'from-emerald-50 to-green-50', accent: 'bg-emerald-500', text: 'text-emerald-700' },
    blue: { bg: 'from-blue-50 to-sky-50', accent: 'bg-blue-500', text: 'text-blue-700' },
    purple: { bg: 'from-purple-50 to-violet-50', accent: 'bg-purple-500', text: 'text-purple-700' },
    orange: { bg: 'from-orange-50 to-amber-50', accent: 'bg-orange-500', text: 'text-orange-700' },
  }
  
  const colors = colorMap[color] || colorMap.green

  useEffect(() => {
    function render() {
      if (!formulaRef.current || !formula) return

      setIsLoading(true)

      try {
        katex.render(formula, formulaRef.current, {
          throwOnError: false,
          displayMode: true,
          trust: true,
          strict: false
        })
        setIsLoading(false)
      } catch (err) {
        console.error('[FormulaCard] Render error for:', formula, err)
        formulaRef.current.innerHTML = `<span style="color:#EF4444;font-size:12px;background:#FEF2F2;padding:10px;border-radius:12px;display:inline-block">公式错误</span>`
        setIsLoading(false)
      }
    }

    // 小延迟以模拟加载状态
    const timer = setTimeout(render, 100)
    return () => clearTimeout(timer)
  }, [formula])

  return (
    <div className={`soft-card p-7 bg-gradient-to-br ${colors.bg} ${className}`}>
      {title && (
        <h3 className="text-xl font-black text-textDark mb-5">{title}</h3>
      )}
      <div
        ref={formulaRef}
        className="text-center text-xl py-5 overflow-x-auto bg-white/60 rounded-2xl shadow-neu-inset relative custom-scrollbar"
        style={{ minHeight: '60px' }}
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex space-x-2">
              <div className="w-2 h-8 bg-gray-200 animate-pulse rounded" />
              <div className="w-2 h-8 bg-gray-200 animate-pulse rounded delay-100" />
              <div className="w-2 h-12 bg-gray-200 animate-pulse rounded delay-200" />
              <div className="w-2 h-6 bg-gray-200 animate-pulse rounded delay-300" />
              <div className="w-2 h-10 bg-gray-200 animate-pulse rounded delay-400" />
            </div>
          </div>
        )}
      </div>
      {description && (
        <p className="text-textLight mt-5 leading-relaxed text-sm font-medium">{description}</p>
      )}
    </div>
  )
}

export default FormulaCard
