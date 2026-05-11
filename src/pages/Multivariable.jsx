import React, { useState, useRef, useEffect } from 'react'
import InteractiveCanvas from '../components/InteractiveCanvas'
import ParameterSlider from '../components/ParameterSlider'
import FormulaCard from '../components/FormulaCard'
import AnimatedButton from '../components/AnimatedButton'
import Breadcrumb from '../components/Breadcrumb'

const Multivariable = () => {
  const [rotationX, setRotationX] = useState(-0.5)
  const [rotationY, setRotationY] = useState(0.5)
  const [scale, setScale] = useState(1)
  const [showTangent, setShowTangent] = useState(false)
  const [showGradient, setShowGradient] = useState(false)
  const [pointX, setPointX] = useState(0.5)
  const [pointY, setPointY] = useState(0.5)

  // Reset view to default
  const resetView = () => {
    setRotationX(-0.5)
    setRotationY(0.5)
    setScale(1)
    setShowTangent(false)
    setShowGradient(false)
    setPointX(0.5)
    setPointY(0.5)
  }

  // Surface function: z = f(x,y) = x² - y² (saddle surface)
  const surfaceFunction = (x, y) => x * x - y * y

  // Partial derivatives
  const partialX = (x) => 2 * x
  const partialY = (y) => -2 * y

  // 3D to 2D projection with rotation
  const project3Dto2D = (x, y, z, width, height, rotX, rotY, scaleVal) => {
    const centerX = width / 2
    const centerY = height / 2

    // Apply rotation around X axis
    let y1 = y * Math.cos(rotX) - z * Math.sin(rotX)
    let z1 = y * Math.sin(rotX) + z * Math.cos(rotX)

    // Apply rotation around Y axis
    let x1 = x * Math.cos(rotY) + z1 * Math.sin(rotY)
    let z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY)

    // Scale and center
    return {
      x: centerX + x1 * scaleVal * 50,
      y: centerY - y1 * scaleVal * 50,
      z: z2
    }
  }

  // Draw 3D surface visualization
  const drawSurface = (ctx, width, height) => {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    const gridSize = 20
    const range = 1.5

    // Collect all line segments with their Z depths for sorting
    const lineSegments = []

    // Draw grid lines on surface (one direction)
    for (let i = -gridSize; i <= gridSize; i++) {
      const points = []
      for (let j = -gridSize; j <= gridSize; j++) {
        const x = (i / gridSize) * range
        const y = (j / gridSize) * range
        const z = surfaceFunction(x, y)
        const point = project3Dto2D(x, y, z, width, height, rotationX, rotationY, scale)
        points.push({ ...point, originalZ: z })
      }
      lineSegments.push({
        points,
        color: i === 0 ? 'rgba(34, 197, 94, 0.8)' : 'rgba(147, 197, 253, 0.4)',
        lineWidth: i === 0 ? 2 : 1,
        avgZ: points.reduce((sum, p) => sum + p.z, 0) / points.length
      })
    }

    // Draw grid lines in other direction
    for (let j = -gridSize; j <= gridSize; j++) {
      const points = []
      for (let i = -gridSize; i <= gridSize; i++) {
        const x = (i / gridSize) * range
        const y = (j / gridSize) * range
        const z = surfaceFunction(x, y)
        const point = project3Dto2D(x, y, z, width, height, rotationX, rotationY, scale)
        points.push({ ...point, originalZ: z })
      }
      lineSegments.push({
        points,
        color: j === 0 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(147, 197, 253, 0.4)',
        lineWidth: j === 0 ? 2 : 1,
        avgZ: points.reduce((sum, p) => sum + p.z, 0) / points.length
      })
    }

    // Sort by Z depth (back to front)
    lineSegments.sort((a, b) => a.avgZ - b.avgZ)

    // Draw sorted line segments
    lineSegments.forEach(segment => {
      ctx.strokeStyle = segment.color
      ctx.lineWidth = segment.lineWidth
      ctx.beginPath()
      segment.points.forEach((point, idx) => {
        if (idx === 0) {
          ctx.moveTo(point.x, point.y)
        } else {
          ctx.lineTo(point.x, point.y)
        }
      })
      ctx.stroke()
    })

    // Draw axes
    const origin = project3Dto2D(0, 0, 0, width, height, rotationX, rotationY, scale)
    const xAxisEnd = project3Dto2D(range, 0, 0, width, height, rotationX, rotationY, scale)
    const yAxisEnd = project3Dto2D(0, range, 0, width, height, rotationX, rotationY, scale)
    const zAxisEnd = project3Dto2D(0, 0, range, width, height, rotationX, rotationY, scale)

    // X axis (red)
    ctx.strokeStyle = '#EF4444'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(origin.x, origin.y)
    ctx.lineTo(xAxisEnd.x, xAxisEnd.y)
    ctx.stroke()

    // Y axis (green)
    ctx.strokeStyle = '#22C55E'
    ctx.beginPath()
    ctx.moveTo(origin.x, origin.y)
    ctx.lineTo(yAxisEnd.x, yAxisEnd.y)
    ctx.stroke()

    // Z axis (blue)
    ctx.strokeStyle = '#3B82F6'
    ctx.beginPath()
    ctx.moveTo(origin.x, origin.y)
    ctx.lineTo(zAxisEnd.x, zAxisEnd.y)
    ctx.stroke()

    // Labels
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('x', xAxisEnd.x + 10, xAxisEnd.y)
    ctx.fillText('y', yAxisEnd.x + 10, yAxisEnd.y)
    ctx.fillText('z', zAxisEnd.x + 10, zAxisEnd.y)

    // Draw selected point and tangent plane if enabled
    if (showTangent || showGradient) {
      const px = pointX
      const py = pointY
      const pz = surfaceFunction(px, py)
      const projectedPoint = project3Dto2D(px, py, pz, width, height, rotationX, rotationY, scale)

      // Draw point
      ctx.fillStyle = '#F97316'
      ctx.beginPath()
      ctx.arc(projectedPoint.x, projectedPoint.y, 8, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#fff'
      ctx.font = 'bold 12px sans-serif'
      ctx.fillText(`(${px.toFixed(2)}, ${py.toFixed(2)})`, projectedPoint.x + 12, projectedPoint.y - 12)

      if (showTangent) {
        // Draw tangent lines (partial derivatives visualization)
        const step = 0.3

        // Tangent in x direction
        const tx1 = project3Dto2D(px - step, py, pz - partialX(px) * step, width, height, rotationX, rotationY, scale)
        const tx2 = project3Dto2D(px + step, py, pz + partialX(px) * step, width, height, rotationX, rotationY, scale)

        ctx.strokeStyle = '#F97316'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(tx1.x, tx1.y)
        ctx.lineTo(tx2.x, tx2.y)
        ctx.stroke()

        // Tangent in y direction
        const ty1 = project3Dto2D(px, py - step, pz - partialY(py) * step, width, height, rotationX, rotationY, scale)
        const ty2 = project3Dto2D(px, py + step, pz + partialY(py) * step, width, height, rotationX, rotationY, scale)

        ctx.strokeStyle = '#8B5CF6'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(ty1.x, ty1.y)
        ctx.lineTo(ty2.x, ty2.y)
        ctx.stroke()
      }

      if (showGradient) {
        // Draw gradient vector
        const gradMag = Math.sqrt(partialX(px) ** 2 + partialY(py) ** 2)
        const gradNormX = partialX(px) / gradMag
        const gradNormY = partialY(py) / gradMag

        const gradEnd = project3Dto2D(
          px + gradNormX * 0.5,
          py + gradNormY * 0.5,
          pz + gradMag * 0.25,
          width, height, rotationX, rotationY, scale
        )

        ctx.strokeStyle = '#F97316'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(projectedPoint.x, projectedPoint.y)
        ctx.lineTo(gradEnd.x, gradEnd.y)
        ctx.stroke()

        // Arrow head
        const angle = Math.atan2(gradEnd.y - projectedPoint.y, gradEnd.x - projectedPoint.x)
        ctx.fillStyle = '#F97316'
        ctx.beginPath()
        ctx.moveTo(gradEnd.x, gradEnd.y)
        ctx.lineTo(
          gradEnd.x - 15 * Math.cos(angle - Math.PI / 6),
          gradEnd.y - 15 * Math.sin(angle - Math.PI / 6)
        )
        ctx.lineTo(
          gradEnd.x - 15 * Math.cos(angle + Math.PI / 6),
          gradEnd.y - 15 * Math.sin(angle + Math.PI / 6)
        )
        ctx.closePath()
        ctx.fill()

        ctx.fillStyle = '#F97316'
        ctx.font = 'bold 14px sans-serif'
        ctx.fillText(`∇f`, gradEnd.x + 10, gradEnd.y)
      }
    }

    // Title
    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText('z = x² - y² (鞍面)', 20, 30)
  }

  // Draw contour plot
  const drawContourPlot = (ctx, width, height) => {
    const padding = 40
    const size = Math.min(width, height) - 2 * padding

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    const centerX = width / 2
    const centerY = height / 2
    const scale = size / 3

    // Draw contour levels
    const levels = [-2, -1, -0.5, 0, 0.5, 1, 2]
    const colors = ['#EF4444', '#FB923C', '#FCD34D', '#ffffff', '#86EFAC', '#4ADE80', '#22C55E']

    levels.forEach((level, idx) => {
      ctx.strokeStyle = colors[idx]
      ctx.lineWidth = level === 0 ? 2 : 1.5
      ctx.setLineDash(level === 0 ? [] : [5, 5])

      ctx.beginPath()
      for (let angle = 0; angle < 2 * Math.PI; angle += 0.05) {
        const r = Math.sqrt(Math.abs(level)) * scale
        if (level >= 0) {
          const x = centerX + r * Math.cos(angle)
          const y = centerY + r * Math.sin(angle)
          if (angle === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        } else {
          const x = centerX + r * Math.cos(angle)
          const y = centerY + r * Math.sin(angle + Math.PI / 2)
          if (angle === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
      }
      ctx.closePath()
      ctx.stroke()
    })
    ctx.setLineDash([])

    // Mark critical point at origin
    ctx.fillStyle = '#F97316'
    ctx.beginPath()
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#1E293B'
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('鞍点 (0,0,0)', centerX + 12, centerY - 12)

    // Axes labels
    ctx.font = '12px sans-serif'
    ctx.fillText('x', width - padding, centerY + 15)
    ctx.fillText('y', centerX + 10, padding - 10)

    ctx.font = 'bold 14px sans-serif'
    ctx.fillText('等高线图', 20, 30)
  }

  return (
    <div className="space-y-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />
      
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-black text-textDark mb-4">
          多元微积分可视化
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          探索三维空间中的曲面、偏导数和梯度场的几何意义
        </p>
      </div>

      {/* Section 1: 3D Surface Visualization */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white mr-3">1</span>
          3D 曲面可视化：z = f(x,y)
        </h2>

        <FormulaCard
          title="当前曲面函数"
          formula="z = f(x,y) = x^2 - y^2"
          description="这是一个经典的鞍面（双曲抛物面），在原点处有鞍点"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <InteractiveCanvas
              draw={drawSurface}
              height="500px"
            />
          </div>

          <div className="space-y-6">
            <ParameterSlider
              label="X轴旋转"
              value={rotationX}
              min={-Math.PI / 2}
              max={Math.PI / 2}
              step={0.05}
              onChange={setRotationX}
            />

            <ParameterSlider
              label="Y轴旋转"
              value={rotationY}
              min={-Math.PI / 2}
              max={Math.PI / 2}
              step={0.05}
              onChange={setRotationY}
            />

            <ParameterSlider
              label="缩放比例"
              value={scale}
              min={0.5}
              max={2}
              step={0.1}
              onChange={setScale}
            />

            <div className="flex flex-col gap-3">
              <AnimatedButton
                variant={showTangent ? 'primary' : 'outline'}
                onClick={() => setShowTangent(!showTangent)}
                className="w-full"
              >
                {showTangent ? '隐藏切平面' : '显示切平面'}
              </AnimatedButton>

              <AnimatedButton
                variant={showGradient ? 'accent' : 'outline'}
                onClick={() => setShowGradient(!showGradient)}
                className="w-full"
              >
                {showGradient ? '隐藏梯度向量' : '显示梯度 ∇f'}
              </AnimatedButton>

              <AnimatedButton
                variant="secondary"
                onClick={resetView}
                className="w-full"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5"></path>
                  </svg>
                  重置视角
                </span>
              </AnimatedButton>
            </div>

            {(showTangent || showGradient) && (
              <>
                <ParameterSlider
                  label="观察点 x 坐标"
                  value={pointX}
                  min={-1}
                  max={1}
                  step={0.05}
                  onChange={setPointX}
                />
                <ParameterSlider
                  label="观察点 y 坐标"
                  value={pointY}
                  min={-1}
                  max={1}
                  step={0.05}
                  onChange={setPointY}
                />
              </>
            )}

            <div className="bg-blue-50 rounded-3xl p-6 border border-secondary/30 learnhub-card">
              <h3 className="font-bold text-textDark mb-3">操作提示</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• 拖动滑块旋转和缩放曲面</li>
                <li>• 点击按钮显示切线和梯度</li>
                <li>• 调整观察点位置查看不同位置的导数</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Contour Plot */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white mr-3">2</span>
          等高线图与极值分析
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
          <div>
            <InteractiveCanvas
              draw={drawContourPlot}
              height="400px"
            />
          </div>

          <div className="space-y-6">
            <FormulaCard
              title="等高线定义"
              formula={String.raw`f(x,y) = c \quad (c \text{ 为常数})`}
              description="等高线是曲面上高度相同的点在 xy 平面上的投影"
            />

            <div className="bg-gradient-to-br from-orange-50 to-accent/10 rounded-3xl p-6 border border-accent/30 learnhub-card">
              <h3 className="font-bold text-lg mb-4">临界点分析</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="font-bold text-accent mb-2">鞍点 Saddle Point</div>
                  <div className="text-sm text-gray-700">
                    在点 (0,0)：∂f/∂x = 0 且 ∂f/∂y = 0<br/>
                    但该点既不是极大值也不是极小值
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="font-bold text-primary mb-2">判别式 D</div>
                  <div className="text-sm font-mono mb-2">
                    D = f<sub>xx</sub>f<sub>yy</sub> - (f<sub>xy</sub>)²
                  </div>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>D &gt; 0, f&lt;sub&gt;xx&lt;/sub&gt; &gt; 0 → 极小值</li>
                    <li>D &gt; 0, f&lt;sub&gt;xx&lt;/sub&gt; &lt; 0 → 极大值</li>
                    <li>D &lt; 0 → 鞍点</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Gradient and Directional Derivative */}
      <section className="bg-white rounded-[32px] p-8 shadow-soft border-[3px] border-textDark learnhub-card">
        <h2 className="text-2xl font-bold text-textDark mb-6 flex items-center">
          <span className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white mr-3">3</span>
          梯度与方向导数
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <FormulaCard
            title="梯度向量"
            formula={String.raw`\nabla f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)`}
            description="梯度指向函数增长最快的方向，其模长表示最大变化率"
          />

          <FormulaCard
            title="方向导数"
            formula={String.raw`D_{\mathbf{u}}f = \nabla f \cdot \mathbf{u}`}
            description="沿单位向量 u 方向的变化率，等于梯度在该方向的投影"
          />
        </div>

        <div className="bg-yellow-50 rounded-3xl p-8 border border-yellow-200">
          <h3 className="text-xl font-bold text-textDark mb-4 text-center">
            核心性质总结
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '📈', title: '最速上升方向', desc: '∇f 指向函数值增长最快的方向' },
              { icon: '🎯', title: '等高线垂直性', desc: '梯度始终垂直于等高线' },
              { icon: '⚡', title: '极值条件', desc: '在极值点，梯度为零向量 ∇f = 0' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-textDark mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Multivariable
