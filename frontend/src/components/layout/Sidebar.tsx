 import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import config from '../../config'
import {Link, useNavigate} from 'react-router-dom'

interface User{
  name : string
}
 const Sidebar = () => {

  const [user,setUser] = useState<User | undefined>(undefined)
  const navigate = useNavigate()
  // console.log(user);
  
  const fetchData = async ()=>{
    try {
      const res = await axios.get(config.ApiPath+'/api/info',config.headers())

      
      if(res.data.result !== undefined) {
        setUser(res.data.result)
      }
    } catch (error) {
      const err = error as Error
      Swal.fire({
        title : 'error',
        text : err.message,
        icon : 'error'
      })
    }
  }

  const handleSignOut = async ()=>{
    try {
      const button = await Swal.fire({
        title : 'ออกจากระบบ',
        text : 'ยินยันการออกจากระบบ',
        icon : 'question',
        showCancelButton : true,
        showConfirmButton : true
      })
      if (button.isConfirmed){
        localStorage.removeItem('token')
        navigate('/')
      }
    } catch (error) {
      const err = error as Error
      Swal.fire({
        title : 'error',
        text : err.message,
        icon : 'error'
      })
    }
  }

  useEffect(()=>{
    fetchData()
  },[])
   return (
     <div>
      <div className="flex flex-col min-h-screen sticky top-0 w-64 bg-slate-900 text-slate-100 shadow-xl">
      {/* 🟢 ส่วนบน: Logo & User Profile */}
      <div className="p-6 border-b border-slate-800">
        <Link to='/home' className="flex items-center space-x-3 mb-6">
          <div className="bg-indigo-500 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <span className="text-xl font-bold tracking-wider">Backoffice</span>
        </Link>

        <div className="flex items-center space-x-3 bg-slate-800/50 p-3 rounded-xl border border-slate-700">
          <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-lg">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name || 'Guest'}</p>
            <p className="text-xs text-slate-400">Standard User</p>
          </div>
        </div>
      </div>

      {/* 🟢 ส่วนกลาง: เมนูต่างๆ */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <Link to="/product" className="flex items-center px-4 py-3 bg-indigo-600 text-white rounded-lg transition-all shadow-lg shadow-indigo-500/20">
          <span className="mr-3">📦</span> Product
        </Link>
        <a href="#" className="flex items-center px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-slate-100 rounded-lg transition-all group">
          <span className="mr-3 group-hover:scale-110 transition-transform">👤</span> Profile
        </a>
       
      </nav>

      {/* 🟢 ส่วนล่าง: ปุ่ม Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleSignOut}
          className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl border border-rose-500/20 transition-all hover:border-rose-500/40"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          Logout
        </button>
      </div>
    </div>
     </div>
   )
 }
 
 export default Sidebar
