import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  // Ensure we safely read role and lower-case it for easier matching
  const role = (localStorage.getItem('role') || '').toLowerCase()

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      navigate('/')
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <div className="w-64 bg-slate-900 text-white flex flex-col shadow-lg z-20">
        <div className="p-6 font-bold text-2xl border-b border-slate-700 text-center tracking-wider hover:bg-slate-800 transition cursor-pointer" onClick={() => navigate('/dashboard')}>
          EMS Admin
        </div>
        <div className="flex flex-col p-4 space-y-2 mt-4">
          
          {/* Admin and HR can see these */}
          {(role === 'admin' || role === 'hr') && (
            <>
              <Link to="/dashboard/departments" className="p-3 bg-slate-800 hover:bg-blue-600 rounded-md transition duration-200 text-sm font-semibold">
                Departments Management
              </Link>
              <Link to="/dashboard/employees" className="p-3 bg-slate-800 hover:bg-blue-600 rounded-md transition duration-200 text-sm font-semibold">
                Employees Management
              </Link>
              <Link to="/dashboard/salaries" className="p-3 bg-slate-800 hover:bg-blue-600 rounded-md transition duration-200 text-sm font-semibold">
                Salaries Management
              </Link>
              <Link to="/dashboard/hr-process" className="p-3 bg-slate-800 hover:bg-blue-600 rounded-md transition duration-200 text-sm font-semibold">
                HR Process
              </Link>
            </>
          )}

          {/* Any role, including simple Employee, can see Attendance */}
          <Link to="/dashboard/attendance" className="p-3 bg-slate-800 hover:bg-blue-600 rounded-md transition duration-200 text-sm font-semibold">
            Attendance Tracking
          </Link>

        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <div className="h-20 bg-white shadow flex justify-between items-center px-8 z-10 border-b border-gray-200">
          <div className="flex items-center w-2/3 md:w-1/2">
             <input 
               type="text" 
               placeholder="Search records..." 
               className="border border-gray-300 rounded-md py-2 px-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
             />
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md font-bold transition duration-200 shadow-sm"
          >
            Logout
          </button>
        </div>
        <div className="p-8 flex-1 overflow-y-auto bg-gray-50 w-full relative">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
