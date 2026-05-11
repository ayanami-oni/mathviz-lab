import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Target, Sparkles, Link2, TrendingUp, BookOpen } from 'lucide-react'
import AnimatedButton from '../components/AnimatedButton'

const Home = () => {
  const [visible, setVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setVisible(true)
    
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const topics = [
    {
      title: '微积分基本定理',
      description: '牛顿-莱布尼茨公式与黎曼和可视化，揭示微分与积分的互逆关系',
      icon: '∫',
      path: '/calculus',
      color: 'green',
      gradient: 'from-emerald-100 to-green-100',
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-100',
      size: 'large',
    },
    {
      title: '级数收敛',
      description: '探索 p-级数、几何级数的收敛性，直观理解无穷级数的求和过程',
      icon: '∑',
      path: '/series',
      color: 'blue',
      gradient: 'from-blue-100 to-sky-100',
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-100',
      size: 'medium',
    },
    {
      title: '多元微积分',
      description: '三维曲面可视化、偏导数几何意义，理解多变量函数的微积分',
      icon: '∇',
      path: '/multivariable',
      color: 'purple',
      gradient: 'from-purple-100 to-violet-100',
      iconColor: 'text-purple-600',
      iconBg: 'bg-purple-100',
      size: 'medium',
    },
    {
      title: '曲线曲面积分',
      description: '格林公式、高斯定理、斯托克斯定理，向量场的通量与环流',
      icon: '∮',
      path: '/integrals',
      color: 'orange',
      gradient: 'from-orange-100 to-amber-100',
      iconColor: 'text-orange-600',
      iconBg: 'bg-orange-100',
      size: 'large',
    },
  ]

  const floatingSymbols = [
    { symbol: '∫', x: '8%', y: '15%', size: 'text-5xl', duration: '8s', delay: '0s' },
    { symbol: '∑', x: '85%', y: '20%', size: 'text-4xl', duration: '7s', delay: '1s' },
    { symbol: 'π', x: '50%', y: '70%', size: 'text-4xl', duration: '6.5s', delay: '2s' },
  ]

  const features = [
    {
      title: '交互式可视化',
      desc: '拖动滑块实时观察数学概念的变化，直观理解抽象理论',
      Icon: Target,
      color: 'softGreen',
    },
    {
      title: '公式动画揭示',
      desc: '逐步展开数学公式，配合详细解释，降低学习难度',
      Icon: Sparkles,
      color: 'softBlue',
    },
    {
      title: '概念连接',
      desc: '展示数学概念之间的联系，构建完整的知识体系',
      Icon: Link2,
      color: 'softPurple',
    },
    {
      title: '进度标记',
      desc: '清晰的学习路径和进度指示，让学习过程更有条理',
      Icon: TrendingUp,
      color: 'softOrange',
    },
  ]

  const quickFacts = [
    { label: '核心专题', value: '4', color: 'bg-emerald-500' },
    { label: '交互演示', value: '20+', color: 'bg-blue-500' },
    { label: '数学公式', value: '50+', color: 'bg-purple-500' },
    { label: '探索无限', value: '∞', color: 'bg-orange-500' },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Floating Background Symbols */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {floatingSymbols.map((item, index) => (
          <div
            key={index}
            className={`${item.size} text-textDark/10 floating-element`}
            style={{
              left: item.x,
              top: item.y,
              animation: `float ${item.duration} ease-in-out infinite`,
              animationDelay: item.delay,
            }}
          >
            {item.symbol}
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center ${visible ? 'animate-fade-in' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2 rounded-full shadow-neu-soft mb-8">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-semibold text-textLight">沉浸式数学学习体验</span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="block text-textDark">探索数学的</span>
              <span className="block bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 bg-clip-text text-transparent">
                视觉之美
              </span>
            </h1>

            <p className="text-lg md:text-xl text-textLight max-w-2xl mx-auto mb-10 leading-relaxed">
              通过创意可视化、动态交互和深度解释，让抽象的数学概念变得生动有趣
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/calculus">
                <AnimatedButton 
                  variant="primary" 
                  size="xl" 
                  className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  开始探索 →
                </AnimatedButton>
              </Link>
              <a href="#topics">
                <AnimatedButton 
                  variant="outline" 
                  size="xl" 
                  className="w-full sm:w-auto border-2 border-textDark/20 hover:border-textDark/40"
                >
                  浏览专题
                </AnimatedButton>
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6">
              {quickFacts.map((fact, index) => (
                <div 
                  key={index} 
                  className={`soft-card px-8 py-5 ${visible ? 'animate-slide-up delay-' + (index + 1) * 100 : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`text-3xl font-black ${fact.color.replace('bg-', 'text-').replace('500', '600')} mb-1`}>
                    {fact.value}
                  </div>
                  <div className="text-sm font-medium text-textLight">{fact.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-textDark mb-4">
              为什么选择 MathViz
            </h2>
            <p className="text-textLight text-lg max-w-2xl mx-auto">
              精心设计的学习体验，让数学学习变得更加高效和愉快
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`soft-card p-6 ${visible ? 'animate-scale-in delay-' + (index + 1) * 100 : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-neu-inset`}>
                  <feature.Icon size={28} strokeWidth={2} className="text-textDark" />
                </div>
                <h3 className="text-lg font-bold text-textDark mb-2">{feature.title}</h3>
                <p className="text-textLight text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section - Creative Staggered Grid */}
      <section id="topics" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent rounded-full"></span>
              <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">学习专题</span>
              <span className="w-8 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent rounded-full"></span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-textDark mb-4">
              探索数学世界
            </h2>
            <p className="text-textLight text-lg max-w-2xl mx-auto">
              从基础到进阶，每个专题都包含丰富的可视化演示和详细解释
            </p>
          </div>

          {/* Creative Staggered Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {topics.map((topic, index) => {
              const isLarge = topic.size === 'large'
              const colSpan = isLarge ? 'lg:col-span-7 md:col-span-2' : 'lg:col-span-5 md:col-span-2'
              const rowOffset = index % 2 === 1 ? 'lg:-mt-12' : ''
              
              return (
                <Link 
                  key={index} 
                  to={topic.path} 
                  className={`${colSpan} ${rowOffset} group block`}
                >
                  <div className={`soft-card p-8 h-full cursor-pointer bg-gradient-to-br ${topic.gradient} hover:scale-[1.02] transition-all duration-300 ${visible ? 'animate-slide-up' : 'opacity-0'}`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-20 h-20 ${topic.iconBg} rounded-3xl flex items-center justify-center text-5xl font-bold ${topic.iconColor} shadow-neu-inset group-hover:scale-110 transition-transform duration-300`}>
                        {topic.icon}
                      </div>
                      <div className="w-12 h-12 bg-white/60 rounded-2xl flex items-center justify-center text-textDark/60 group-hover:text-textDark group-hover:translate-x-1 transition-all duration-300 shadow-neu-soft">
                        →
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-black text-textDark mb-3 group-hover:text-emerald-700 transition-colors duration-200">
                      {topic.title}
                    </h3>
                    
                    <p className="text-textLight leading-relaxed mb-6">
                      {topic.description}
                    </p>

                    {/* Progress Dots */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-textLight mr-2">学习进度</span>
                      {[0, 1, 2].map((dotIndex) => (
                        <div 
                          key={dotIndex}
                          className={`progress-dot ${topic.iconBg.replace('bg-', 'bg-').replace('100', '300')} ${dotIndex === 0 ? topic.iconBg.replace('bg-', 'bg-').replace('100', '500') : ''}`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Formula Preview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="soft-card p-8 md:p-12 text-center">
            <div className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-4">
              核心公式预览
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-textDark mb-8">
              探索微积分的核心定理
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="soft-card p-6 bg-gradient-to-br from-emerald-50 to-green-50">
                <div className="text-3xl font-bold text-emerald-700 mb-2">∫</div>
                <div className="text-xs text-textLight font-medium">牛顿-莱布尼茨</div>
              </div>
              <div className="soft-card p-6 bg-gradient-to-br from-blue-50 to-sky-50">
                <div className="text-3xl font-bold text-blue-700 mb-2">∑</div>
                <div className="text-xs text-textLight font-medium">级数收敛</div>
              </div>
              <div className="soft-card p-6 bg-gradient-to-br from-purple-50 to-violet-50">
                <div className="text-3xl font-bold text-purple-700 mb-2">∇</div>
                <div className="text-xs text-textLight font-medium">多元微积分</div>
              </div>
            </div>

            <Link to="/calculus">
              <AnimatedButton 
                variant="primary" 
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-green-500 text-white"
              >
                开始学习之旅
              </AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-100 via-green-100 to-teal-100 rounded-[40px] p-10 md:p-16 text-center shadow-neu-soft">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-green-500 rounded-3xl flex items-center justify-center animate-bounce-gentle">
              <BookOpen size={40} className="text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-textDark mb-4">
              准备好开始学习了吗？
            </h2>
            <p className="text-textLight text-lg mb-8 max-w-xl mx-auto">
              立即开始探索数学的奇妙世界，让学习变得更加有趣和高效
            </p>
            <Link to="/calculus">
              <AnimatedButton 
                variant="primary" 
                size="xl"
                className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-xl"
              >
                立即开始 →
              </AnimatedButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
