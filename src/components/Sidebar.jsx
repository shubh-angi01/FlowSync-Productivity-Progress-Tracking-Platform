import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const navStyle = ({ isActive }) =>
    `block px-4 py-2 rounded-lg transition ${
      isActive
        ? 'bg-cyan-400 text-black font-semibold'
        : 'text-white hover:bg-slate-800'
    }`

  return (
    <div className="w-64 min-h-screen bg-slate-900 p-6">
      <h1 className="text-4xl font-bold text-cyan-400 mb-2">
        FlowSync
      </h1>

      <p className="text-slate-400 mb-10">
        Productivity Platform
      </p>

      <div className="flex flex-col gap-4">
        <NavLink to="/dashboard" className={navStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/progress" className={navStyle}>
          Progress
        </NavLink>

        <NavLink to="/analytics" className={navStyle}>
          Analytics
        </NavLink>

        <NavLink to="/settings" className={navStyle}>
          Settings
        </NavLink>
      </div>
    </div>
  )
}