import React from 'react'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Calculator } from 'lucide-react'
import AnimatedButton from '../components/AnimatedButton'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center max-w-2xl mx-auto px-4">
        {/* Mathematical 404 Illustration */}
        <div className="mb-8 relative">
          <div className="text-[180px] font-black text-emerald-500/10 leading-none select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-green-500 rounded-3xl flex items-center justify-center shadow-neu-float animate-bounce-gentle">
              <Calculator size={64} className="text-white" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-textDark mb-4">
          页面未找到
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto leading-relaxed">
          哎呀！这个数学公式似乎无解... 让我们回到首页重新开始探索吧
        </p>

        {/* Math-themed error message */}
        <div className="bg-white rounded-3xl p-6 shadow-neu-soft mb-8 inline-block">
          <code className="text-lg text-primary font-mono">
            lim(x→∞) 页面 = 未定义 (Undefined)
          </code>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <AnimatedButton variant="primary" size="lg">
              <span className="flex items-center gap-2">
                <Home size={20} />
                返回首页
              </span>
            </AnimatedButton>
          </Link>
          <AnimatedButton variant="outline" size="lg" onClick={() => window.history.back()}>
            <span className="flex items-center gap-2">
              <ArrowLeft size={20} />
              返回上页
            </span>
          </AnimatedButton>
        </div>

        {/* Fun math facts */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/60 backdrop-blur rounded-2xl p-4 shadow-neu-inset">
            <div className="text-2xl mb-2">π</div>
            <div className="text-gray-600">3.14159...</div>
          </div>
          <div className="bg-white/60 backdrop-blur rounded-2xl p-4 shadow-neu-inset">
            <div className="text-2xl mb-2">e</div>
            <div className="text-gray-600">2.71828...</div>
          </div>
          <div className="bg-white/60 backdrop-blur rounded-2xl p-4 shadow-neu-inset">
            <div className="text-2xl mb-2">φ</div>
            <div className="text-gray-600">1.61803...</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
