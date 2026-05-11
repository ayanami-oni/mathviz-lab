import React, { useState, useRef } from 'react'
import InteractiveCanvas from '../components/InteractiveCanvas'
import ParameterSlider from '../components/ParameterSlider'
import FormulaCard from '../components/FormulaCard'
import AnimatedButton from '../components/AnimatedButton'
import Breadcrumb from '../components/Breadcrumb'

const Integrals = () => {
  const [segments, setSegments] = useState(12)
  const [showSegments, setShowSegments] = useState(false)
  const [vectorFieldScale, setVectorFieldScale] = useState(1)
  const [showGreenTheorem, setShowGreenTheorem] = useState(false)
  const [animationStep, setAnimationStep] = useState(0)
  const animationRef = useRef(null)

  // Parametric curve: circle or ellipse
  const curveX = (t) => Math.cos(t)
  const curveY = (t) => Math.sin(t)

  // Curve derivative
  const curveDX = (t) => -Math.sin(t)
  const curveDY = (t) => Math.cos(t)

  // Draw first-type line integral (curve mass calculation)
  const drawFirstTypeIntegral = (ctx, width, height) => {
    const padding = 80
    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) / 3

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Draw coordinate axes
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padding, centerY)
    ctx.lineTo(width - padding, centerY)
    ctx.moveTo(centerX, padding)
    ctx.lineTo(centerX, height - padding)
    ctx.stroke()

    // Draw the curve (circle/ellipse)
    ctx.strokeStyle = '#22C55E'
    ctx.lineWidth = 3
    ctx.beginPath()

    for (let t = 0; t <= 2 * Math.PI; t += 0.02) {
      const x = centerX + curveX(t) * radius
      const y = centerY - curveY(t) * radius * 0.6
      if (t === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.closePath()
    ctx.stroke()

    // Draw segments if enabled
    if (showSegments && segments > 0) {
      const segmentLength = (2 * Math.PI) / segments

      for (let i = 0; i < segments; i++) {
        const t1 = i * segmentLength
        const t2 = (i + 1) * segmentLength
        const tMid = (t1 + t2) / 2

        const x1 = centerX + curveX(t1) * radius
        const y1 = centerY - curveY(t1) * radius * 0.6
        const x2 = centerX + curveX(t2) * radius
        const y2 = centerY - curveY(t2) * radius * 0.6

        // Color gradient based on position
        const hue = (i / segments) * 360
        ctx.strokeStyle = `hsla(${hue}, 70%, 60%, 0.8)`
        ctx.lineWidth = 8
        ctx.lineCap = 'round'

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()

        // Draw ds label on first few segments
        if (i < 3) {
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          ctx.fillStyle = '#1E293B'
          ctx.font = 'bold 11px sans-serif'
          ctx.fillText('ds', mx + 10, my)
        }
      }

      // Calculate approximate arc length
      let totalLength = 0
      for (let i = 0; i < segments; i++) {
        const t = i * segmentLength + segmentLength / 2
        const dx = curveDX(t) * radius
        const dy = curveDY(t) * radius * 0.6
        totalLength += Math.sqrt(dx * dx + dy * dy) * segmentLength
      }

      ctx.fillStyle = '#F97316'
      ctx.font = 'bold 16px sans-serif'
      ctx.fillText(`弧长 ≈ ${totalLength.toFixed(2)} (${segments}段)`, padding, padding - 20)
    } else {
      ctx.fillStyle = '#1E293B'
      ctx.font = 'bold 14px sans-serif'
      ctx.fillText('第一类曲线积分：∫f(x,y)ds', padding, padding - 20)
    }

    // Labels
    ctx.fillStyle = '#1E293B'
    ctx.font = '12px sans-serif'
    ctx.fillText('x', width - padding + 10, centerY + 5)
    ctx.fillText('y', centerX + 5, padding - 10)
  }

  // Draw second-type line integral (vector field work)
  const drawSecondTypeIntegral = (ctx, width, height) => {
    const padding = 80
    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) / 4

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    // Draw vector field F(x,y) = (-y, x) (rotation field)
    const fieldResolution = 15
    for (let i = -fieldResolution; i <= fieldResolution; i++) {
      for (let j = -fieldResolution; j <= fieldResolution; j++) {
        const x = centerX + (i / fieldResolution) * (width - 2 * padding) * 0.9
        const y = centerY - (j / fieldResolution) * (height - 2 * padding) * 0.9

        // Vector field: rotation
        const fx = -(y - centerY) * 0.03 * vectorFieldScale
        const fy = (x - centerX) * 0.03 * vectorFieldScale

        const mag = Math.sqrt(fx * fx + fy * fy)
        if (mag > 0.5) {
          const scale = Math.min(mag, 25) / mag
          const endX = x + fx * scale
          const endY = y + fy * scale

          // Color based on magnitude
          const intensity = Math.min(mag / 30, 1)
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.3 + intensity * 0.5})`
          ctx.lineWidth = 1.5

          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(endX, endY)
          ctx.stroke()

          // Arrow head
          if (mag > 2) {
            const angle = Math.atan2(fy, fx)
            ctx.beginPath()
            ctx.moveTo(endX, endY)
            ctx.lineTo(
              endX - 6 * Math.cos(angle - Math.PI / 6),
              endY - 6 * Math.sin(angle - Math.PI / 6)
            )
            ctx.moveTo(endX, endY)
            ctx.lineTo(
              endX - 6 * Math.cos(angle + Math.PI / 6),
              endY - 6 * Math.sin(angle + Math.PI / 6)
            )
            ctx.stroke()
          }
        }
      }
    }

    // Draw integration path (circle)
    ctx.strokeStyle = '#F97316'
    ctx.lineWidth = 4
    ctx.setLineDash([8, 4])
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.stroke()
    ctx.setLineDash([])

    // Draw direction arrows on path
    for (let t = 0; t < 2 * Math.PI; t += Math.PI / 2) {
      const x = centerX + Math.cos(t) * radius
      const y = centerY - Math.sin(t) * radius
      const tangentAngle = t + Math.PI / 2

      ctx.fillStyle = '#F97316'
      ctx.beginPath()
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(-tangentAngle)
      ctx.moveTo(8, 0)
      ctx.lineTo(-4, -5)
      ctx.lineTo(-4, 5)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    // Labels and info
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('向量场 F = (-y, x)', padding, padding - 20)
    ctx.font = '12px sans-serif'
    ctx.fillText('积分路径 C', centerX + radius + 15, centerY)

    // Work value display
    const workValue = 2 * Math.PI * radius * radius / 10000
    ctx.fillStyle = '#22C55E'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText(`做功 W = ∮C F·dr ≈ ${workValue.toFixed(2)}`, width - 250, padding - 20)
  }

  // Draw Green's theorem visualization
  const drawGreensTheorem = (ctx, width, height) => {
    const padding = 80
    const centerX = width / 2
    const centerY = height / 2
    const size = Math.min(width, height) / 3

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    if (!showGreenTheorem) {
      ctx.fillStyle = '#1E293B'
      ctx.font = '18px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('点击"显示格林公式演示"按钮开始', centerX, centerY)
      ctx.textAlign = 'left'
      return
    }

    // Animation phases
    const phase = animationStep % 4

    if (phase === 0 || phase === 2) {
      // Show closed curve integral (left side of equation)
      ctx.strokeStyle = '#22C55E'
      ctx.lineWidth = 4

      // Draw a simple closed curve (ellipse with a bump)
      ctx.beginPath()
      for (let t = 0; t <= 2 * Math.PI; t += 0.05) {
        const r = size * (1 + 0.3 * Math.cos(2 * t))
        const x = centerX + r * Math.cos(t)
        const y = centerY + r * Math.sin(t) * 0.7
        if (t === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.stroke()

      // Fill region D
      ctx.fillStyle = phase === 2 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(147, 197, 253, 0.1)'
      ctx.fill()

      // Direction arrows
      for (let t = 0; t < 2 * Math.PI; t += Math.PI / 3) {
        const r = size * (1 + 0.3 * Math.cos(2 * t))
        const x = centerX + r * Math.cos(t)
        const y = centerY + r * Math.sin(t) * 0.7
        const tangentAngle = t + Math.atan2(
          -0.7 * r * Math.cos(t) + size * 0.7 * (-0.6) * Math.sin(2 * t) * Math.sin(t),
          -r * Math.sin(t) + size * (-0.6) * Math.sin(2 * t) * Math.cos(t)
        )

        ctx.fillStyle = phase === 2 ? '#22C55E' : '#3B82F6'
        ctx.beginPath()
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(-tangentAngle)
        ctx.moveTo(10, 0)
        ctx.lineTo(-5, -6)
        ctx.lineTo(-5, 6)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      // Label
      ctx.fillStyle = '#1E293B'
      ctx.font = 'bold 18px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(phase === 0 ? '左侧：闭路曲线积分 ∮C' : '右侧：区域 D 的二重积分', centerX, padding - 20)
      ctx.font = '14px sans-serif'
      ctx.fillText(phase === 0 ? '沿边界 C 正向积分' : '在区域 D 上积分', centerX, height - padding + 30)
      ctx.textAlign = 'left'

    } else if (phase === 1 || phase === 3) {
      // Show transformation arrow
      ctx.fillStyle = '#F97316'
      ctx.font = 'bold 48px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(phase === 1 ? '⇓' : '⇑', centerX, centerY)
      ctx.textAlign = 'left'

      ctx.font = 'bold 16px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(phase === 1 ? '格林公式转换' : '等式成立！', centerX, centerY + 50)
      ctx.textAlign = 'left'
    }

    // Equation at bottom
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 16px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('∮C (Pdx + Qdy) = ∬D (∂Q/∂x - ∂P/∂y) dA', centerX, height - 40)
    ctx.textAlign = 'left'
  }

  return (
    <div className="space-y-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />
      
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-black text-textDark mb-4">
          曲线与曲面积分
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          深入理解第一类、第二类曲线积分及格林公式的几何意义
        </p>
      </div>

      {/* Section 1: First-Type Line Integral */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white mr-3">1</span>
          第一类曲线积分：曲线质量计算
        </h2>

        <FormulaCard
          title="定义"
          formula={String.raw`\int_C f(x,y)\,ds`}
          description="对弧长的曲线积分，表示密度为 f(x,y) 的曲线 C 的总质量。ds 是弧长微元。"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <InteractiveCanvas
              draw={drawFirstTypeIntegral}
              height="400px"
            />
          </div>

          <div className="space-y-6">
            <ParameterSlider
              label="分割段数 n"
              value={segments}
              min={4}
              max={36}
              step={1}
              onChange={setSegments}
            />

            <AnimatedButton
              variant={showSegments ? 'primary' : 'outline'}
              onClick={() => setShowSegments(!showSegments)}
              className="w-full"
            >
              {showSegments ? '隐藏分割' : '显示曲线分割'}
            </AnimatedButton>

            <div className="bg-green-50 rounded-3xl p-6 border border-primary/30">
              <h3 className="font-bold text-textDark mb-3">物理意义</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• 设曲线 C 上线密度 ρ(x,y)</li>
                <li>• 总质量 M = ∫<sub>C</sub> ρ(x,y)ds</li>
                <li>• 将曲线分成小段，每段近似为直线</li>
                <li>• 当 n→∞ 时，得到精确值</li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-3xl p-6 border border-secondary/30">
              <h3 className="font-bold text-textDark mb-3">计算方法</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                若曲线参数方程为 x=x(t), y=y(t), t∈[a,b]，则：
                <br />
                <span className="font-mono mt-2 block">
                  ds = √(x'(t)² + y'(t)²) dt
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Second-Type Line Integral */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white mr-3">2</span>
          第二类曲线积分：向量场做功
        </h2>

        <FormulaCard
          title="向量场的线积分"
          formula={String.raw`\int_C \mathbf{F} \cdot d\mathbf{r} = \int_C P\,dx + Q\,dy`}
          description="表示力场 F 沿路径 C 对质点所做的功。结果可正可负，取决于方向。"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <InteractiveCanvas
              draw={drawSecondTypeIntegral}
              height="450px"
            />
          </div>

          <div className="space-y-6">
            <ParameterSlider
              label="向量场强度"
              value={vectorFieldScale}
              min={0.2}
              max={2}
              step={0.1}
              onChange={setVectorFieldScale}
            />

            <div className="bg-gradient-to-br from-blue-50 to-secondary/10 rounded-3xl p-6 border border-secondary/30 learnhub-card">
              <h3 className="font-bold text-lg mb-3">当前示例</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>向量场:</span>
                  <span className="font-mono font-semibold">F = (-y, x)</span>
                </div>
                <div className="flex justify-between">
                  <span>类型:</span>
                  <span className="text-blue-600 font-semibold">旋转场</span>
                </div>
                <div className="flex justify-between">
                  <span>散度:</span>
                  <span className="font-mono">div F = 0</span>
                </div>
                <div className="flex justify-between">
                  <span>旋度:</span>
                  <span className="font-mono">curl F = 2k̂</span>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-3xl p-6 border border-accent/30 learnhub-card">
              <h3 className="font-bold text-textDark mb-3">关键性质</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• 做功 W = ∫<sub>C</sub> F · dr</li>
                <li>• 与路径方向有关：反向则变号</li>
                <li>• 保守场：做功只与起点终点有关</li>
                <li>• 此旋转场不是保守场</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Green's Theorem */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white mr-3">3</span>
          格林公式：连接线积分与面积分
        </h2>

        <FormulaCard
          title="格林公式 (Green's Theorem)"
          formula={String.raw`\oint_C (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`}
          description="将平面闭路曲线积分转化为该曲线所围区域上的二重积分。这是斯托克斯公式的二维特例。"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <InteractiveCanvas
              draw={drawGreensTheorem}
              height="400px"
            />
          </div>

          <div className="space-y-6">
            <AnimatedButton
              variant="accent"
              onClick={() => {
                setShowGreenTheorem(true)
                // 使用 requestAnimationFrame 实现连续动画
                if (animationRef.current) {
                  cancelAnimationFrame(animationRef.current)
                }
                const animate = () => {
                  setAnimationStep(prev => {
                    const nextStep = prev + 1
                    if (nextStep >= 8) {
                      return prev // 停止在最后一步
                    }
                    animationRef.current = requestAnimationFrame(animate)
                    return nextStep
                  })
                }
                animationRef.current = requestAnimationFrame(animate)
              }}
              className="w-full"
            >
              下一步动画
            </AnimatedButton>

            <AnimatedButton
              variant="outline"
              onClick={() => {
                setShowGreenTheorem(false)
                setAnimationStep(0)
                if (animationRef.current) {
                  cancelAnimationFrame(animationRef.current)
                  animationRef.current = null
                }
              }}
              className="w-full"
            >
              重置演示
            </AnimatedButton>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-6 border border-purple-200">
              <h3 className="font-bold text-lg mb-3">动画说明</h3>
              <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
                <li>显示闭路曲线 C 及正向</li>
                <li>展示公式转换过程</li>
                <li>高亮区域 D</li>
                <li>验证等式成立</li>
              </ol>
            </div>

            <div className="bg-yellow-50 rounded-3xl p-6 border border-yellow-200">
              <h3 className="font-bold text-textDark mb-3">重要应用</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li><strong>面积计算:</strong></li>
                <li className="font-mono pl-4">A = ½ ∮(xdy - ydx)</li>
                <li><strong>判断保守性:</strong></li>
                <li className="pl-4">若 ∂Q/∂x = ∂P/∂y，则为保守场</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Example Calculation */}
        <div className="mt-8 bg-gray-50 rounded-3xl p-8 border border-gray-200">
          <h3 className="text-xl font-bold text-textDark mb-6 text-center">
            示例验证：用格林公式计算面积
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-primary mb-4">直接计算（线积分）</h4>
              <p className="text-sm text-gray-700 leading-relaxed font-mono">
                单位圆 C: x=cos(t), y=sin(t)<br/>
                A = ½ ∮(xdy - ydx)<br/>
                = ½ ∫₀²π(cos²t + sin²t)dt<br/>
                = ½ · 2π = π ✓
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="font-bold text-accent mb-4">格林公式（面积分）</h4>
              <p className="text-sm text-gray-700 leading-relaxed font-mono">
                取 P=-y/2, Q=x/2<br/>
                ∂Q/∂x - ∂P/∂y = 1/2 - (-1/2) = 1<br/>
                A = ∬<sub>D</sub> 1 dA<br/>
                = 单位圆面积 = π ✓
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-[40px] p-8 md:p-12">
        <h2 className="text-3xl font-black text-center mb-8 text-textDark">
          三种积分类型对比
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: '第一类曲线积分',
              symbol: '∫ f ds',
              desc: '对弧长积分',
              use: '质量、重心',
              color: 'from-green-100 to-green-200'
            },
            {
              title: '第二类曲线积分',
              symbol: '∫ F·dr',
              desc: '对坐标积分',
              use: '功、环量',
              color: 'from-blue-100 to-blue-200'
            },
            {
              title: '二重积分',
              symbol: '∬ dA',
              desc: '面积分',
              use: '体积、通量',
              color: 'from-orange-100 to-orange-200'
            }
          ].map((item, index) => (
            <div key={index} className={`bg-gradient-to-br ${item.color} rounded-3xl p-8 text-center shadow-soft`}>
              <div className="text-4xl font-black font-mono mb-4">{item.symbol}</div>
              <h3 className="text-xl font-bold text-textDark mb-3">{item.title}</h3>
              <p className="text-sm text-gray-700 mb-2">{item.desc}</p>
              <p className="text-xs font-semibold text-gray-600">应用：{item.use}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white/80 backdrop-blur rounded-3xl p-6 text-center">
          <p className="text-lg font-bold text-textDark">
            格林公式将它们联系起来：∮<sub>C</sub>(Pdx+Qdy) = ∬<sub>D</sub>(∂Q/∂x - ∂P/∂y)dA
          </p>
        </div>
      </section>
    </div>
  )
}

export default Integrals
