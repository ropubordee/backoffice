import React from 'react'

const Navbar = () => {
  return (
   <nav className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
          Admin Panel v1.0
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        {/* ปุ่มแจ้งเตือน (ตัวอย่าง) */}
        <div className="h-8 w-px bg-gray-200 mx-2"></div>
        <span className="text-sm font-medium text-gray-700">ระบบจัดการสินค้า</span>
      </div>
    </nav>
  )
}

export default Navbar
