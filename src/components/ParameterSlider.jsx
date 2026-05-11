import React from 'react'

const ParameterSlider = ({
  label,
  value,
  min,
  max,
  step = 0.1,
  onChange,
  unit = '',
  showValue = true,
  color = 'emerald'
}) => {
  const colorMap = {
    emerald: { main: '#10B981', dark: '#059669', light: '#D1FAE5' },
    blue: { main: '#60A5FA', dark: '#3B82F6', light: '#DBEAFE' },
    purple: { main: '#A78BFA', dark: '#8B5CF6', light: '#EDE9FE' },
    orange: { main: '#FBBF24', dark: '#F59E0B', light: '#FFF7ED' },
  }
  
  const colors = colorMap[color] || colorMap.emerald
  
  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-textDark">{label}</label>
        {showValue && (
          <span className="text-sm font-black text-white px-4 py-1.5 rounded-full shadow-neu-soft" style={{ backgroundColor: colors.dark }}>
            {typeof value === 'number' ? value.toFixed(2) : value}{unit}
          </span>
        )}
      </div>
      <div className="relative">
        <div className="h-3 rounded-full bg-gray-100 shadow-neu-inset overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-150"
            style={{ 
              width: `${percentage}%`,
              background: `linear-gradient(90deg, ${colors.dark}, ${colors.main})`
            }}
          />
        </div>
        <input
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          aria-label={`${label} 滑块`}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          className="absolute inset-0 w-full h-3 opacity-0 cursor-pointer slider-thumb"
        />
      </div>
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: ${colors.dark};
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
          border: 3px solid white;
        }
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
        }
        .slider-thumb::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: ${colors.dark};
          cursor: pointer;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </div>
  )
}

export default ParameterSlider
