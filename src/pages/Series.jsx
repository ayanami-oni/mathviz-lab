import React, { useState, useRef, useEffect } from 'react'
import InteractiveCanvas from '../components/InteractiveCanvas'
import ParameterSlider from '../components/ParameterSlider'
import FormulaCard from '../components/FormulaCard'
import AnimatedButton from '../components/AnimatedButton'
import Breadcrumb from '../components/Breadcrumb'
import { Ruler, Target, Search, Lightbulb, BookOpen, PartyPopper, AlertTriangle, Settings2, BarChart3, Star, Wrench } from 'lucide-react'

const Series = () => {
  const [pValue, setPValue] = useState(2)
  const [currentStep, setCurrentStep] = useState(0)
  const maxSteps = 20
  const [isPlaying, setIsPlaying] = useState(false)
  const intervalRef = useRef(null)

  // Calculate p-series term: 1/n^p
  const pSeriesTerm = (n, p) => 1 / Math.pow(n, p)

  // Calculate partial sum
  const calculatePartialSum = (n, p) => {
    let sum = 0
    for (let i = 1; i <= n; i++) {
      sum += pSeriesTerm(i, p)
    }
    return sum
  }

  // Draw convergent series visualization
  const drawConvergentSeries = (ctx, width, height) => {
    const padding = 60
    const graphWidth = width - 2 * padding
    const graphHeight = height - 2 * padding

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Grid
    ctx.strokeStyle = '#e5e7eb'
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

    // Axes
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(padding, padding)
    ctx.stroke()

    // Draw convergent series (p=2): ∑1/n² → π²/6 ≈ 1.645
    const limitValue = Math.PI * Math.PI / 6
    const xScale = graphWidth / maxSteps
    const yScale = graphHeight / 2

    // Draw limit line
    ctx.strokeStyle = '#F97316'
    ctx.lineWidth = 2
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(padding, height - padding - limitValue * yScale)
    ctx.lineTo(width - padding, height - padding - limitValue * yScale)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.fillStyle = '#F97316'
    ctx.font = '12px sans-serif'
    ctx.fillText(`极限值 ≈ ${limitValue.toFixed(3)}`, width - padding - 80, height - padding - limitValue * yScale - 8)

    // Draw partial sums with animation
    ctx.strokeStyle = '#22C55E'
    ctx.fillStyle = 'rgba(34, 197, 94, 0.1)'
    ctx.lineWidth = 2

    let prevSum = 0
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)

    for (let n = 1; n <= currentStep; n++) {
      const term = pSeriesTerm(n, 2)
      const sum = prevSum + term
      const px = padding + n * xScale
      const py = height - padding - sum * yScale

      if (n === 1) {
        ctx.lineTo(px, py)
      } else {
        ctx.lineTo(px, py)
      }

      // Fill area under curve
      if (n <= currentStep) {
        ctx.fillRect(
          padding + (n - 1) * xScale,
          height - padding - sum * yScale,
          xScale,
          sum * yScale
        )
      }

      // Draw point
      ctx.fillStyle = '#22C55E'
      ctx.beginPath()
      ctx.arc(px, py, 4, 0, Math.PI * 2)
      ctx.fill()

      prevSum = sum
    }
    ctx.stroke()

    // Labels
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('收敛级数: ∑(1/n²)', padding, padding - 20)
    ctx.fillText(`当前项数: ${currentStep}`, padding + graphWidth / 2 - 40, height - 20)
  }

  // Draw divergent series visualization
  const drawDivergentSeries = (ctx, width, height) => {
    const padding = 60
    const graphWidth = width - 2 * padding
    const graphHeight = height - 2 * padding

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Grid
    ctx.strokeStyle = '#e5e7eb'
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

    // Axes
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(padding, padding)
    ctx.stroke()

    // Draw harmonic series (p=1): ∑1/n → ∞
    const xScale = graphWidth / maxSteps
    const yScale = graphHeight / 5

    // Draw partial sums
    ctx.strokeStyle = '#EF4444'
    ctx.lineWidth = 2

    let sum = 0
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)

    for (let n = 1; n <= currentStep; n++) {
      sum += 1 / n
      const px = padding + n * xScale
      const py = height - padding - Math.min(sum, 5) * yScale

      ctx.lineTo(px, py)

      // Draw point
      ctx.fillStyle = '#EF4444'
      ctx.beginPath()
      ctx.arc(px, py, 4, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.stroke()

    // Arrow indicating divergence
    if (currentStep > 15 && sum > 3) {
      ctx.strokeStyle = '#EF4444'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(width - padding - 30, height - padding - 4 * yScale)
      ctx.lineTo(width - padding - 30, padding + 20)
      ctx.stroke()

      // Arrow head
      ctx.beginPath()
      ctx.moveTo(width - padding - 35, padding + 25)
      ctx.lineTo(width - padding - 30, padding + 15)
      ctx.lineTo(width - padding - 25, padding + 25)
      ctx.closePath()
      ctx.fillStyle = '#EF4444'
      ctx.fill()
    }

    // Labels
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('发散级数: ∑(1/n) 调和级数', padding, padding - 20)
    ctx.fillText(`当前部分和 ≈ ${sum.toFixed(3)}`, padding + graphWidth / 2 - 50, height - 20)
  }

  // Draw p-series experiment
  const drawPSeriesExperiment = (ctx, width, height) => {
    const padding = 60
    const graphWidth = width - 2 * padding
    const graphHeight = height - 2 * padding

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Grid and axes (same as before)
    ctx.strokeStyle = '#e5e7eb'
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

    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)
    ctx.lineTo(padding, padding)
    ctx.stroke()

    // Calculate and draw p-series
    const xScale = graphWidth / maxSteps
    const isConvergent = pValue > 1
    const maxY = isConvergent ? 10 : 8
    const yScale = graphHeight / maxY

    // Determine color based on convergence
    const lineColor = isConvergent ? '#22C55E' : '#EF4444'
    const fillColor = isConvergent ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)'

    let sum = 0
    ctx.strokeStyle = lineColor
    ctx.fillStyle = fillColor
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(padding, height - padding)

    for (let n = 1; n <= currentStep; n++) {
      const term = pSeriesTerm(n, pValue)
      sum += term
      const px = padding + n * xScale
      const py = height - padding - Math.min(sum, maxY) * yScale

      ctx.lineTo(px, py)

      // Draw point
      ctx.fillStyle = lineColor
      ctx.beginPath()
      ctx.arc(px, py, 4, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.stroke()

    // Status indicator
    ctx.font = 'bold 16px sans-serif'
    ctx.fillStyle = lineColor
    ctx.fillText(
      `p-级数: ∑(1/n^${pValue.toFixed(1)})`,
      padding,
      padding - 20
    )

    const statusText = isConvergent ? '✓ 收敛' : '✗ 发散'
    ctx.fillText(statusText, width - padding - 80, padding - 20)

    ctx.fillStyle = '#1E293B'
    ctx.font = '14px sans-serif'
    ctx.fillText(`部分和 S${currentStep} ≈ ${sum.toFixed(4)}`, padding + graphWidth / 2 - 60, height - 20)
  }

  const handleNextStep = () => {
    if (currentStep < maxSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const handleAutoPlay = () => {
    if (isPlaying) {
      // 暂停
      setIsPlaying(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    } else {
      // 播放
      if (currentStep >= maxSteps) return
      setIsPlaying(true)
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= maxSteps) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
            setIsPlaying(false)
            return maxSteps
          }
          return prev + 1
        })
      }, 300)
    }
  }

  return (
    <div className="space-y-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Page Header */}
      <div className="text-center relative">
        <div className="absolute -top-8 -left-8 text-6xl opacity-20 float-slow">∑</div>
        <h1 className="text-4xl md:text-5xl font-black text-textDark mb-4">
          级数收敛性探索
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          通过交互式实验，直观理解级数的收敛与发散现象
        </p>
        <div className="absolute -bottom-8 -right-8 text-5xl opacity-20 float-medium">∞</div>
      </div>

      {/* Intro Section with Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[32px] p-6 border-2 border-primary/20 learnhub-card">
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4">
            <Ruler size={28} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-textDark mb-2">什么是级数？</h2>
          <p className="text-gray-600 text-sm">
            级数是数列的和，即把数列的各项依次相加：
            S = a₁ + a₂ + a₃ + ...
          </p>
        </div>

        <div className="bg-gradient-to-br from-secondary/5 to-accent/5 rounded-[32px] p-6 border-2 border-secondary/20 learnhub-card">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
            <Target size={28} className="text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-textDark mb-2">收敛 vs 发散</h2>
          <p className="text-gray-600 text-sm">
            部分和数列有极限 → 收敛；否则 → 发散
          </p>
        </div>

        <div className="bg-gradient-to-br from-accent/5 to-primary/5 rounded-[32px] p-6 border-2 border-accent/20 learnhub-card">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-4">
            <Search size={28} className="text-orange-600" />
          </div>
          <h2 className="text-xl font-bold text-textDark mb-2">判别方法</h2>
          <p className="text-gray-600 text-sm">
            比较法、比值法、根值法、积分法...多种工具
          </p>
        </div>
      </div>

      {/* Section 1: Convergent vs Divergent Comparison */}
      <section className="relative">
        <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-2 h-32 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
        
        <div className="bg-white rounded-[32px] p-8 border-[3px] border-textDark learnhub-card">
          <div className="flex items-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-2xl font-bold mr-4 shadow-lg">
              1
            </div>
            <div>
              <h2 className="text-2xl font-bold text-textDark">收敛 vs 发散：并排对比</h2>
              <p className="text-gray-500 mt-1">通过实际图像理解两者的本质区别</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="relative">
              <div className="absolute -top-3 -right-3 bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold border-2 border-green-300">
                收敛 ✓
              </div>
              <h3 className="text-lg font-bold text-primary mb-4 pl-2 border-l-4 border-primary">收敛级数示例</h3>
              <InteractiveCanvas
                draw={drawConvergentSeries}
                height="320px"
                className="mb-6"
              />
              <div className="grid grid-cols-1 gap-4">
                <FormulaCard
                  formula={String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6} \approx 1.6449`}
                  description="p=2 的 p-级数，巴塞尔问题的解"
                  theme="green"
                />
                <FormulaCard
                  formula={String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}\ (p>1) \text{ 均收敛}`}
                  description="p>1 时，部分和增长越来越慢，趋近于有限极限"
                  theme="blue"
                />
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-3 -right-3 bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-bold border-2 border-red-300">
                发散 ✗
              </div>
              <h3 className="text-lg font-bold text-red-500 mb-4 pl-2 border-l-4 border-red-500">发散级数示例</h3>
              <InteractiveCanvas
                draw={drawDivergentSeries}
                height="320px"
                className="mb-6"
              />
              <div className="grid grid-cols-1 gap-4">
                <FormulaCard
                  formula={String.raw`\sum_{n=1}^{\infty} \frac{1}{n} = \infty`}
                  description="调和级数（p=1），虽然项趋于0，但和趋于无穷"
                  theme="red"
                />
                <FormulaCard
                  formula={String.raw`1 + \frac{1}{2} + (\frac{1}{3} + \frac{1}{4}) + (\frac{1}{5}+...+\frac{1}{8}) + ... > \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + ...`}
                  description="分组比较法证明调和级数发散"
                  theme="orange"
                />
              </div>
            </div>
          </div>

          {/* Animation Controls */}
          <div className="flex flex-wrap gap-4 items-center justify-center bg-gradient-to-r from-gray-50 to-gray-100 rounded-[32px] p-6 border border-gray-200">
            <AnimatedButton
              variant="primary"
              onClick={handleNextStep}
              disabled={currentStep >= maxSteps}
              size="large"
            >
              {currentStep >= maxSteps ? '✓ 已完成' : '下一步 (+1项)'}
            </AnimatedButton>
            <AnimatedButton
              variant={isPlaying ? 'accent' : 'secondary'}
              onClick={handleAutoPlay}
              disabled={currentStep >= maxSteps && !isPlaying}
              size="large"
            >
              {isPlaying ? '⏸ 暂停' : '▶ 自动播放'}
            </AnimatedButton>
            <AnimatedButton
              variant="outline"
              onClick={handleReset}
              size="large"
            >
              重置
            </AnimatedButton>
            <div className="ml-4 bg-white rounded-[28px] px-8 py-4 shadow-lg border-2 border-gray-300">
              <span className="text-lg font-bold text-textDark">
                当前进度: <span className="text-primary text-2xl">{currentStep}</span>/{maxSteps}
                {isPlaying && <span className="ml-2 text-emerald-500 animate-pulse">●</span>}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: P-Series Interactive Experiment */}
      <section className="relative">
        <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-2 h-32 bg-gradient-to-b from-secondary to-accent rounded-full"></div>
        
        <div className="bg-white rounded-[32px] p-8 border-[3px] border-textDark learnhub-card">
          <div className="flex items-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center text-white text-2xl font-bold mr-4 shadow-lg">
              2
            </div>
            <div>
              <h2 className="text-2xl font-bold text-textDark">p-级数实验：探索收敛边界</h2>
              <p className="text-gray-500 mt-1">调整参数 p，观察级数行为的转变</p>
            </div>
          </div>

          {/* Key Formula at Top */}
          <div className="mb-8">
            <FormulaCard
              title="p-级数定义"
              formula={String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`}
              description="当 p > 1 时收敛，当 p ≤ 1 时发散。p=1 是临界边界！"
              theme="purple"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            <div className="lg:col-span-7">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[24px] p-4 border border-primary/20">
                <h3 className="font-bold text-textDark mb-3 text-center">实时可视化</h3>
                <InteractiveCanvas
                  draw={drawPSeriesExperiment}
                  height="380px"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-[28px] p-6 border-2 border-secondary/30 learnhub-card">
                <h4 className="font-bold text-lg text-textDark mb-4 flex items-center">
                  <span className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center mr-3">
                    <Settings2 size={16} />
                  </span>
                  参数控制
                </h4>
                <ParameterSlider
                  label="p 值"
                  value={pValue}
                  min={0.1}
                  max={4}
                  step={0.1}
                  onChange={(val) => {
                    setPValue(val)
                    setCurrentStep(0)
                  }}
                  showValue={true}
                />
                
                <div className="mt-6 text-center">
                  <div className={`inline-block px-6 py-3 rounded-full font-bold text-lg ${
                    pValue > 1 ? 'bg-green-100 text-green-700 border-2 border-green-400' : 'bg-red-100 text-red-700 border-2 border-red-400'
                  }`}>
                    {pValue > 1 ? '✓ 收敛' : '✗ 发散'}
                  </div>
                </div>
              </div>

              <div className={`rounded-[28px] p-6 border-2 ${
                pValue > 1 ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
              } learnhub-card`}>
                <h4 className="font-bold text-lg mb-4 flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-br from-primary to-secondary text-white rounded-full flex items-center justify-center mr-3">
                    <BarChart3 size={16} />
                  </span>
                  详细分析
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center bg-white/70 px-4 py-2 rounded-xl">
                    <span className="text-gray-700 font-medium">当前 p 值:</span>
                    <span className="font-mono font-bold text-lg text-textDark">{pValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/70 px-4 py-2 rounded-xl">
                    <span className="text-gray-700 font-medium">条件:</span>
                    <span className="font-mono font-bold">{pValue > 1 ? '> 1 (满足)' : '≤ 1 (不满足)'}</span>
                  </div>
                  <div className="pt-3 border-t border-current/20 text-gray-600 leading-relaxed">
                    {pValue > 1
                      ? <span className="flex items-start gap-2"><PartyPopper size={18} className="text-green-500 flex-shrink-0 mt-0.5" /> 当 p &gt; 1 时，p-级数收敛。部分和增长越来越慢，最终趋近于一个有限极限。</span>
                      : <span className="flex items-start gap-2"><AlertTriangle size={18} className="text-orange-500 flex-shrink-0 mt-0.5" /> 当 p ≤ 1 时，p-级数发散。虽然各项趋于0，但它们的和仍会无限增长。</span>
                    }
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-primary/5 rounded-[28px] p-6 border-2 border-blue-200 learnhub-card">
                <h4 className="font-bold text-lg text-textDark mb-4 flex items-center">
                  <span className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center mr-3">
                    <Target size={16} />
                  </span>
                  经典案例
                </h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between items-center bg-white/80 px-4 py-3 rounded-xl border border-green-200">
                    <span className="font-mono font-medium">p = 2 (巴塞尔问题)</span>
                    <span className="text-green-600 font-bold text-lg">→ π²/6 ≈ 1.6449</span>
                  </li>
                  <li className="flex justify-between items-center bg-white/80 px-4 py-3 rounded-xl border border-red-200">
                    <span className="font-mono font-medium">p = 1 (调和级数)</span>
                    <span className="text-red-600 font-bold text-lg">→ ∞</span>
                  </li>
                  <li className="flex justify-between items-center bg-white/80 px-4 py-3 rounded-xl border border-green-200">
                    <span className="font-mono font-medium">p = 3 (阿培里常数)</span>
                    <span className="text-green-600 font-bold text-lg">→ ζ(3) ≈ 1.2021</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-wrap gap-4 items-center justify-center bg-gradient-to-r from-primary/10 to-secondary/10 rounded-[28px] p-6 border border-primary/20">
            <AnimatedButton variant="primary" onClick={handleNextStep} disabled={currentStep >= maxSteps} size="xl">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                添加下一项
              </span>
            </AnimatedButton>
            <AnimatedButton variant={isPlaying ? 'accent' : 'secondary'} onClick={handleAutoPlay} disabled={currentStep >= maxSteps && !isPlaying} size="xl">
              {isPlaying ? (
                <span className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16"></rect>
                    <rect x="14" y="4" width="4" height="16"></rect>
                  </svg>
                  暂停
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21"></polygon>
                  </svg>
                  自动累加
                </span>
              )}
            </AnimatedButton>
            <AnimatedButton variant="outline" onClick={handleReset} size="xl">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
                重置实验
              </span>
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* Section 3: Key Theorems Gallery */}
      <section className="relative">
        <div className="absolute -left-4 -right-4 top-0 bottom-0 bg-gradient-to-b from-accent/5 to-transparent rounded-[32px] -z-10"></div>
        
        <div className="bg-white rounded-[32px] p-8 border-[3px] border-textDark learnhub-card">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <h2 className="text-3xl font-black text-textDark">重要判别法大全</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              掌握这些工具，你就能判断各种级数的收敛性！
            </p>
          </div>

          {/* Staggered Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Row 1 */}
            <div className="md:col-span-1 md:row-span-1">
              <FormulaCard
                title="比较判别法"
                formula={String.raw`0 \leq a_n \leq b_n, \quad \sum b_n \text{ 收敛} \implies \sum a_n \text{ 收敛}`}
                description="如果较大项的级数收敛，则较小项的级数也收敛。反之，如果较小项的级数发散，则较大项的级数也发散。"
                theme="green"
              />
            </div>
            
            <div className="md:col-span-1 md:row-span-2">
              <FormulaCard
                title="达朗贝尔比值判别法"
                formula={String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`}
                description={`
                  • L < 1: 级数绝对收敛
                  • L > 1: 级数发散
                  • L = 1: 判别法失效
                `}
                theme="blue"
              />
            </div>

            {/* Row 2 */}
            <div className="md:col-span-1 md:row-span-2">
              <FormulaCard
                title="柯西根值判别法"
                formula={String.raw`L = \lim_{n\to\infty} \sqrt[n]{|a_n|}`}
                description={`
                  • L < 1: 绝对收敛
                  • L > 1: 发散
                  • L = 1: 失效
                  适用于含 n 次幂的级数
                `}
                theme="purple"
              />
            </div>

            <div className="md:col-span-1 md:row-span-1">
              <FormulaCard
                title="柯西积分判别法"
                formula={String.raw`\sum_{n=1}^{\infty} f(n) \text{ 与 } \int_1^{\infty} f(x)\,dx \text{ 同敛散}`}
                description="要求 f(x) 非负、单调递减。将级数与反常积分联系起来。"
                theme="orange"
              />
            </div>

            {/* Additional Full Width Cards */}
            <div className="md:col-span-2">
              <div className="bg-gradient-to-br from-yellow-50 to-accent/5 rounded-[28px] p-6 border-2 border-yellow-200 learnhub-card">
                <h4 className="font-bold text-xl text-textDark mb-4 flex items-center">
                  <span className="w-10 h-10 bg-yellow-400 text-yellow-900 rounded-full flex items-center justify-center mr-3">
                    <Lightbulb size={20} />
                  </span>
                  判别法选择指南
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/80 p-4 rounded-2xl border border-yellow-100">
                    <h5 className="font-bold text-textDark mb-2">含阶乘 n!</h5>
                    <p className="text-sm text-gray-600">优先选择比值判别法</p>
                  </div>
                  <div className="bg-white/80 p-4 rounded-2xl border border-yellow-100">
                    <h5 className="font-bold text-textDark mb-2">含 n 次幂</h5>
                    <p className="text-sm text-gray-600">优先选择根值判别法</p>
                  </div>
                  <div className="bg-white/80 p-4 rounded-2xl border border-yellow-100">
                    <h5 className="font-bold text-textDark mb-2">函数可积分</h5>
                    <p className="text-sm text-gray-600">优先选择积分判别法</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-[28px] p-6 border-2 border-primary/30 learnhub-card">
                <h4 className="font-bold text-xl text-textDark mb-4 flex items-center">
                  <span className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center mr-3">
                    <BookOpen size={20} />
                  </span>
                  莱布尼茨交错级数判别法
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FormulaCard
                    formula={String.raw`\sum (-1)^n a_n \text{ 收敛 } \iff \begin{cases} a_n \downarrow 0 \\ a_n > 0 \end{cases}`}
                    description="交替级数，通项绝对值单调递减趋于0，则级数收敛"
                    theme="pink"
                  />
                  <div className="flex items-center justify-center">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 text-center">
                      <div className="text-5xl mb-2">∑(-1)ⁿ/n</div>
                      <div className="font-bold text-textDark">经典示例：交错调和级数</div>
                      <div className="text-primary font-black text-2xl mt-2">→ ln 2 ≈ 0.693</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Summary Section */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-[40px] p-10 border-3 border-primary/20">
        <h3 className="text-2xl font-bold text-center text-textDark mb-6 flex items-center justify-center gap-2">
          <PartyPopper size={24} className="text-emerald-500" />
          本章学习要点
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div className="bg-white rounded-[24px] p-5 shadow-soft border-2 border-primary/30 learnhub-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-xl flex-shrink-0">
                ✓
              </div>
              <div>
                <h4 className="font-bold text-textDark text-lg">理解收敛与发散</h4>
                <p className="text-gray-600 text-sm">部分和有极限则收敛，否则发散，这是最基本的概念</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-[24px] p-5 shadow-soft border-2 border-secondary/30 learnhub-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center text-white text-xl flex-shrink-0">
                ✦
              </div>
              <div>
                <h4 className="font-bold text-textDark text-lg">掌握 p-级数</h4>
                <p className="text-gray-600 text-sm">p &gt; 1 收敛，p ≤ 1 发散，这是常用的比较基准</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-[24px] p-5 shadow-soft border-2 border-accent/30 learnhub-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center text-white text-xl flex-shrink-0">
                <Wrench size={24} />
              </div>
              <div>
                <h4 className="font-bold text-textDark text-lg">应用判别法</h4>
                <p className="text-gray-600 text-sm">比较法、比值法、根值法、积分法，灵活运用</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-[24px] p-5 shadow-soft border-2 border-primary/30 learnhub-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-400 rounded-2xl flex items-center justify-center text-white text-xl flex-shrink-0">
                <Star size={24} />
              </div>
              <div>
                <h4 className="font-bold text-textDark text-lg">培养直觉</h4>
                <p className="text-gray-600 text-sm">通过可视化培养对级数行为的直观理解</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Series
