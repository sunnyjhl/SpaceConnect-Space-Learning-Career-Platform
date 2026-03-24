import { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Sun, Moon, LogOut, User, Home, BookOpen, MessageCircle, Briefcase } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Navbar = ({ darkMode, setDarkMode, user }) => {
  const location = useLocation()
  const { logout } = useAuth()

  const navigation = [
    { name: 'Home', href: '/', icon: Home, public: true },
    { name: 'Dashboard', href: '/dashboard', icon: User, protected: true },
    { name: 'Courses', href: '/courses', icon: BookOpen, protected: true },
    { name: 'Community', href: '/community', icon: MessageCircle, protected: true },
    { name: 'Opportunities', href: '/opportunities', icon: Briefcase, protected: true },
  ]

  const handleLogout = () => {
    logout()
  }

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-blue-600 bg-clip-text text-transparent hover:scale-105 transition-all">
          SpaceConnect 🚀
        </Link>

        <div className="flex items-center space-x-2">
          {navigation.map((item) => {
            if (!user && !item.public) return null
            const active = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 hover:glass ${
                  active ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}

          {user && (
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <Link to="/profile" className="flex items-center space-x-2 p-2 hover:bg-white/10 rounded-lg transition-colors">
                <img src={user.profilePic} alt="Profile" className="w-8 h-8 rounded-full" />
                <span>{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

