import React, { useState, useRef, useEffect } from 'react'
import InteractiveCanvas from '../components/InteractiveCanvas'
import ParameterSlider from '../components/ParameterSlider'
import FormulaCard from '../components/FormulaCard'
import AnimatedButton from '../components/AnimatedButton'
import Breadcrumb from '../components/Breadcrumb'

const Calculus = () => {
  const [upperLimit, setUpperLimit] = useState(2)
  const [rectangles, setRectangles] = useState(8)
  const [showRiemann, setShowRiemann] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  // Function: f(x) = x^2
  const f = (x) => x * x

  // Draw Newton-Leibnitz visualization
  const drawNewtonLeibnitz = (ctx, width, height) => {
    const padding = 60
    const graphWidth = width - 2 * padding
    const graphHeight = height - 2 * padding

    // Clear canvas
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Draw grid
    ctx.strokeStyle = '#f0f0f0'
    ctx.lineWidth = 1
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath()
      ctx.moveTo(padding + (i * graphWidth) / 10, padding)
      ctx.lineTo(padding + (i * graphWidth) / 10, height - padding)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(padding, padding + (i * graphHeight) / 10)
      ctx.lineTo(width - padding, padding + (i * graphHeight) / 10)
      ctx.stroke()
    }

    // Draw axes
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 3

    // X-axis
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()

    // Y-axis
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(padding, padding)
    ctx.stroke()

    // Scale: x from 0 to 3, y from 0 to 9
    const xScale = graphWidth / 3
    const yScale = graphHeight / 9

    // Draw function curve f(x) = x^2
    ctx.strokeStyle = '#059669'
    ctx.lineWidth = 4
    ctx.beginPath()
    for (let px = 0; px <= graphWidth; px++) {
      const x = px / xScale
      if (x <= 3) {
        const y = f(x)
        const py = height - padding - y * yScale
        if (px === 0) {
          ctx.moveTo(padding + px, py)
        } else {
          ctx.lineTo(padding + px, py)
        }
      }
    }
    ctx.stroke()

    // Fill area under curve up to upperLimit
    if (upperLimit > 0 && upperLimit <= 3) {
      // Create gradient for fill
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, 'rgba(5, 150, 105, 0.15)')
      gradient.addColorStop(1, 'rgba(16, 185, 129, 0.35)')
      
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.moveTo(padding, height - padding)

      for (let px = 0; px <= upperLimit * xScale; px++) {
        const x = px / xScale
        const y = f(x)
        const py = height - padding - y * yScale
        ctx.lineTo(padding + px, py)
      }

      ctx.lineTo(padding + upperLimit * xScale, height - padding)
      ctx.closePath()
      ctx.fill()

      // Draw vertical line at upper limit
      ctx.strokeStyle = '#F59E0B'
      ctx.lineWidth = 3
      ctx.setLineDash([8, 5])
      ctx.beginPath()
      ctx.moveTo(padding + upperLimit * xScale, height - padding)
      ctx.lineTo(padding + upperLimit * xScale, height - padding - f(upperLimit) * yScale)
      ctx.stroke()
      ctx.setLineDash([])

      // Draw upper limit circle
      ctx.fillStyle = '#F59E0B'
      ctx.beginPath()
      ctx.arc(padding + upperLimit * xScale, height - padding - f(upperLimit) * yScale, 8, 0, Math.PI * 2)
      ctx.fill()

      // Label the area value
      const areaValue = (upperLimit ** 3) / 3
      ctx.fillStyle = '#1E293B'
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
      ctx.fillText(`面积 = ${areaValue.toFixed(2)}`, padding + 15, padding + 30)
    }

    // Labels
    ctx.fillStyle = '#475569'
    ctx.font = '14px -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    ctx.fillText('x', width - padding + 15, height - padding + 5)
    ctx.fillText('y', padding - 25, padding - 10)
    ctx.fillText('f(x) = x²', width - 100, padding + 25)
  }

  // Draw Riemann sum visualization
  const drawRiemannSum = (ctx, width, height) => {
    const padding = 60
    const graphWidth = width - 2 * padding
    const graphHeight = height - 2 * padding

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Grid
    ctx.strokeStyle = '#f0f0f0'
    ctx.lineWidth = 1
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath()
      ctx.moveTo(padding + (i * graphWidth) / 10, padding)
      ctx.lineTo(padding + (i * graphWidth) / 10, height - padding)
      ctx.stroke()
    }

    // Axes
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(padding, padding)
    ctx.stroke()

    const xScale = graphWidth / 3
    const yScale = graphHeight / 9
    const n = Math.floor(rectangles)
    const dx = 3 / n

    // Draw rectangles with gradient
    for (let i = 0; i < n; i++) {
      const xLeft = i * dx
      const xMid = xLeft + dx / 2
      const heightVal = f(xMid)
      
      // Gradient for each rectangle
      const gradient = ctx.createLinearGradient(
        padding + xLeft * xScale, height - padding,
        padding + xLeft * xScale, height - padding - heightVal * yScale
      )
      const alpha = 0.35 + (i / n) * 0.35
      gradient.addColorStop(0, `rgba(59, 130, 246, ${alpha})`)
      gradient.addColorStop(1, `rgba(96, 165, 250, ${alpha - 0.15})`)
      
      ctx.fillStyle = gradient
      ctx.fillRect(
        padding + xLeft * xScale,
        height - padding - heightVal * yScale,
        dx * xScale,
        heightVal * yScale
      )

      ctx.strokeStyle = '#3B82F6'
      ctx.lineWidth = 2
      ctx.strokeRect(
        padding + xLeft * xScale,
        height - padding - heightVal * yScale,
        dx * xScale,
        heightVal * yScale
      )
    }

    // Draw curve
    ctx.strokeStyle = '#059669'
    ctx.lineWidth = 4
    ctx.beginPath()
    for (let px = 0; px <= graphWidth; px++) {
      const x = px / xScale
      if (x <= 3) {
        const y = f(x)
        const py = height - padding - y * yScale
        if (px === 0) ctx.moveTo(padding + px, py)
        else ctx.lineTo(padding + px, py)
      }
    }
    ctx.stroke()

    // Calculate and display Riemann sum
    let sum = 0
    for (let i = 0; i < n; i++) {
      const xMid = (i + 0.5) * dx
      sum += f(xMid) * dx
    }

    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
    ctx.fillText(`黎曼和 ≈ ${sum.toFixed(4)} (n=${n})`, padding, padding - 10)
    ctx.fillStyle = '#059669'
    ctx.fillText(`精确值 = 9.0000`, padding + 200, padding - 10)
  }

  const steps = [
    { id: 1, title: '牛顿-莱布尼茨公式', color: 'emerald', icon: '∫' },
    { id: 2, title: '黎曼和可视化', color: 'blue', icon: '∑' },
    { id: 3, title: '导数与积分关系', color: 'purple', icon: '⚡' },
  ]

  return (
    <div className="space-y-10 relative">
      {/* Floating decorative elements */}
      <div className="fixed top-32 left-8 text-8xl text-emerald-500/5 animate-float pointer-events-none">∫</div>
      <div className="fixed bottom-32 right-8 text-7xl text-blue-500/5 animate-float pointer-events-none" style={{ animationDelay: '1s' }}>∂</div>
      
      {/* Breadcrumb Navigation */}
      <Breadcrumb />
      
      {/* Page Header */}
      <div className={`text-center ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
        <div className="inline-flex items-center gap-2 bg-white shadow-neu-soft px-5 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-bold text-emerald-700">微积分基础</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-textDark mb-4">
          微积分定理可视化
        </h1>
        <p className="text-lg text-textLight max-w-2xl mx-auto">
          通过交互式演示，深入理解牛顿-莱布尼茨公式和黎曼和的本质
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold shadow-neu-soft ${
              step.color === 'emerald' ? 'bg-emerald-500 text-white' :
              step.color === 'blue' ? 'bg-blue-500 text-white' :
              'bg-purple-500 text-white'
            }`}>
              {step.icon}
            </div>
            {index < steps.length - 1 && (
              <div className="w-16 h-1.5 bg-gray-200 rounded-full mx-2">
                <div className={`h-full rounded-full ${
                  step.color === 'emerald' ? 'bg-emerald-300' :
                  step.color === 'blue' ? 'bg-blue-300' :
                  'bg-purple-300'
                }`} style={{ width: '60%' }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Section 1: Newton-Leibnitz Formula */}
      <section className={`${visible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
        <div className="soft-card p-8 md:p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-neu-soft">
              1
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-textDark">
                牛顿-莱布尼茨公式
              </h2>
              <p className="text-textLight mt-1">连接微分与积分的桥梁</p>
            </div>
          </div>

          <FormulaCard
            title="核心公式"
            formula={String.raw`\int_a^b f(x)\,dx = F(b) - F(a)`}
            description="其中 F'(x) = f(x)，即 F 是 f 的原函数。这个定理告诉我们，积分的计算可以通过求原函数的差值来完成！"
            className="mb-8"
            color="green"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <InteractiveCanvas
                draw={drawNewtonLeibnitz}
                height="420px"
              />
            </div>

            <div className="space-y-6">
              <ParameterSlider
                label="积分上限 b"
                value={upperLimit}
                min={0.1}
                max={3}
                step={0.1}
                onChange={setUpperLimit}
                color="emerald"
              />

              <div className="soft-card p-6 bg-gradient-to-br from-emerald-50 to-green-50">
                <h3 className="font-black text-textDark mb-4 text-lg">实时计算</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                    <span className="text-textLight font-bold text-sm">函数</span>
                    <span className="font-mono font-black text-emerald-700">f(x) = x²</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                    <span className="text-textLight font-bold text-sm">原函数</span>
                    <span className="font-mono font-black text-emerald-700">F(x) = x³/3</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-emerald-100">
                    <span className="text-textLight font-bold text-sm">上限 b</span>
                    <span className="font-mono font-black text-amber-600">{upperLimit.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-textDark font-black text-base">定积分值</span>
                    <span className="font-mono font-black text-2xl text-emerald-600">{((upperLimit ** 3) / 3).toFixed(4)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <AnimatedButton
              variant="outline"
              onClick={() => setUpperLimit(2)}
            >
              ↺ 重置参数
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* Section 2: Riemann Sum */}
      <section className={`${visible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
        <div className="soft-card p-8 md:p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-sky-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-neu-soft">
              2
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-textDark">
                黎曼和：从离散到连续
              </h2>
              <p className="text-textLight mt-1">观察矩形面积如何逼近曲线下的真实面积</p>
            </div>
          </div>

          <FormulaCard
            title="黎曼和定义"
            formula={String.raw`\sum_{i=1}^{n} f(\xi_i)\,\Delta x_i \rightarrow \int_a^b f(x)\,dx`}
            description="当 n → ∞ 时，矩形面积之和趋近于曲线下的精确面积。这就是积分的本质——无穷分割后的求和！"
            className="mb-8"
            color="blue"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              {showRiemann ? (
                <InteractiveCanvas
                  draw={drawRiemannSum}
                  height="420px"
                />
              ) : (
                <div className="canvas-container h-[420px] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-sky-50">
                  <div className="text-7xl mb-6">📊</div>
                  <p className="text-textLight text-lg font-medium mb-4">点击下方按钮开始黎曼和动画演示</p>
                  <div className="text-sm text-blue-600 font-bold">通过矩形面积来估算曲线下的面积</div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <ParameterSlider
                label="矩形数量 n"
                value={rectangles}
                min={2}
                max={50}
                step={1}
                onChange={setRectangles}
                color="blue"
              />

              <AnimatedButton
                variant="primary"
                onClick={() => setShowRiemann(!showRiemann)}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-500 to-sky-500 hover:from-blue-600 hover:to-sky-600"
              >
                {showRiemann ? '隐藏演示' : '显示黎曼和'}
              </AnimatedButton>

              <div className="soft-card p-6 bg-gradient-to-br from-blue-50 to-sky-50">
                <h3 className="font-black text-textDark mb-4 text-lg">观察要点</h3>
                <ul className="space-y-3">
                  {[
                    '拖动滑块增加 n 值',
                    '观察矩形如何逼近曲线',
                    '注意误差逐渐减小',
                    '当 n→∞ 时，和→精确值'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-textLight text-sm font-medium leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Derivative vs Integral Relationship */}
      <section className={`${visible ? 'animate-slide-up delay-300' : 'opacity-0'}`}>
        <div className="soft-card p-8 md:p-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-neu-soft">
              3
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-textDark">
                导数与积分的互逆关系
              </h2>
              <p className="text-textLight mt-1">理解微分与积分如何相互关联</p>
            </div>
          </div>

          <FormulaCard
            title="微积分基本定理"
            formula={String.raw`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`}
            description="积分函数的导数等于被积函数本身——这是连接微分与积分的桥梁，也是整个微积分的核心！"
            className="mb-10"
            color="purple"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="soft-card p-8 bg-gradient-to-br from-emerald-50 to-green-50">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4 shadow-neu-soft">
                  ∫
                </div>
                <h3 className="text-xl font-black text-textDark">积分过程</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 shadow-neu-inset">
                  <div className="text-lg font-mono font-black text-textDark">f(x)</div>
                  <div className="text-textLight mt-2 text-sm font-medium">原函数（导数）</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl text-emerald-600 font-black">↓ 积分 ↓</div>
                  <div className="text-xs text-emerald-500 font-bold mt-1">求和 / 累加</div>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-neu-inset">
                  <div className="text-lg font-mono font-black text-textDark">F(x) = ∫f(x)dx</div>
                  <div className="text-textLight mt-2 text-sm font-medium">原函数（累积）</div>
                </div>
              </div>
            </div>

            <div className="soft-card p-8 bg-gradient-to-br from-purple-50 to-violet-50">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4 shadow-neu-soft">
                  d/dx
                </div>
                <h3 className="text-xl font-black text-textDark">求导过程</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 shadow-neu-inset">
                  <div className="text-lg font-mono font-black text-textDark">F(x)</div>
                  <div className="text-textLight mt-2 text-sm font-medium">原函数（位置）</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl text-purple-600 font-black">↓ 求导 ↓</div>
                  <div className="text-xs text-purple-500 font-bold mt-1">求差 / 变化率</div>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-neu-inset">
                  <div className="text-lg font-mono font-black text-textDark">f(x) = F'(x)</div>
                  <div className="text-textLight mt-2 text-sm font-medium">变化率（速度）</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-[28px] p-8 shadow-neu-soft">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="text-4xl">💡</div>
              <h3 className="text-xl font-black text-textDark">核心洞察</h3>
            </div>
            <p className="text-center text-lg font-bold text-textDark leading-relaxed">
              积分是"求和"（从变化率到总量），导数是"求差"（从总量到变化率）。
              <br />
              <span className="text-amber-700">它们互为逆运算，完美地统一了微分与积分！</span>
            </p>
          </div>
        </div>
      </section>

      {/* Connection Visual */}
      <div className={`text-center py-10 ${visible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
        <div className="inline-flex items-center gap-3 text-2xl text-emerald-600 font-black">
          <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
          <span>继续探索更多数学主题 →</span>
          <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
        </div>
      </div>
    </div>
  )
}

export default Calculus
