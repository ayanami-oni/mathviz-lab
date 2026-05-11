import React from 'react'

const Layout = ({ children }) => {
  return (
    <div className="pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  )
}

export default Layout
