import React from 'react'

const Footer = () => {
  return (
  <footer className="bg-white border-t border-gray-200 py-4 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-sm text-gray-500">
          © 2024 <span className="font-semibold text-indigo-600">MyStock</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <a href="#" className="hover:text-gray-600">Privacy Policy</a>
          <a href="#" className="hover:text-gray-600">Support</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
