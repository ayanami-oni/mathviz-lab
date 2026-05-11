import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Sigma, Navigation, Orbit, Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const mobileMenuRef = useRef(null)
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const [isScrolled, setIsScrolled] = useState(false)

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 关闭菜单时焦点返回按钮
  useEffect(() => {
    if (!isOpen && menuButtonRef.current) {
      menuButtonRef.current.focus()
    }
    if (isOpen && firstLinkRef.current) {
      firstLinkRef.current.focus()
    }
  }, [isOpen])

  // Escape 键关闭菜单
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  const navItems = [
    { path: '/', label: '首页', Icon: Home },
    { path: '/calculus', label: '微积分定理', Icon: Sigma },
    { path: '/series', label: '级数收敛', Icon: Sigma },
    { path: '/multivariable', label: '多元微积分', Icon: Navigation },
    { path: '/integrals', label: '曲线曲面积分', Icon: Orbit },
  ]

  return (
    <nav className={`fixed top-4 left-4 right-4 z-50 bg-white/85 backdrop-blur-xl rounded-[32px] transition-all duration-300 ${
      isScrolled ? 'shadow-neu-float' : 'shadow-neu-soft'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-neu-soft group-hover:shadow-neu-float transition-all duration-300 transform group-hover:scale-105">
              M
            </div>
            <span className="text-xl font-black text-textDark hidden sm:block">
              MathViz
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-5 py-2.5 rounded-2xl font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-neu-soft'
                      : 'text-textDark hover:bg-emerald-50 hover:shadow-neu-soft dark:hover:bg-gray-800'
                  }`}
                >
                  <item.Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white rounded-full" />
                  )}
                </Link>
              )
            })}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? '关闭菜单' : '打开菜单'}
            className="md:hidden w-12 h-12 flex flex-col items-center justify-center space-y-1.5 rounded-2xl bg-white shadow-neu-soft hover:shadow-neu-float cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30"
          >
            {isOpen ? (
              <X size={24} className="text-textDark" />
            ) : (
              <Menu size={24} className="text-textDark" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-100" ref={mobileMenuRef}>
            <div className="flex flex-col space-y-2">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    ref={index === 0 ? firstLinkRef : null}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-5 py-3 rounded-2xl font-bold transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                      isActive
                        ? 'bg-emerald-500 text-white shadow-neu-soft'
                        : 'text-textDark hover:bg-emerald-50'
                    }`}
                  >
                    <item.Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
