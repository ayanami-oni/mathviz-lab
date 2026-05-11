import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

const pageNames = {
  '/calculus': '微积分定理',
  '/series': '级数收敛',
  '/multivariable': '多元微积分',
  '/integrals': '曲线曲面积分'
}

const Breadcrumb = () => {
  const location = useLocation()

  if (location.pathname === '/') return null

  const breadcrumbs = [
    { path: '/', label: '首页', Icon: Home }
  ]

  if (location.pathname !== '/') {
    breadcrumbs.push({
      path: location.pathname,
      label: pageNames[location.pathname] || '页面'
    })
  }

  return (
    <nav aria-label="面包屑导航" className="mb-6">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center">
            {index > 0 && (
              <ChevronRight size={16} className="mx-2 text-gray-400" />
            )}
            {index === breadcrumbs.length - 1 ? (
              <span className="font-semibold text-textDark" aria-current="page">
                {crumb.Icon && <crumb.Icon size={16} className="inline mr-1" />}
                {crumb.label}
              </span>
            ) : (
              <Link
                to={crumb.path}
                className="text-textLight hover:text-primary transition-colors duration-200 flex items-center"
              >
                <crumb.Icon size={16} className="mr-1" />
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumb
