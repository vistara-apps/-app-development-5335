import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  VideoIcon, 
  BarChart3, 
  Settings, 
  User,
  LogOut,
  Menu,
  X
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import Button from './Button'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Video Editor', href: '/editor', icon: VideoIcon },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

export default function AppShell({ children, variant = 'default' }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { state } = useApp()

  const isDashboard = variant === 'dashboard'

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-dark-surface border-r border-dark-border
        transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center px-6 border-b border-dark-border">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <VideoIcon size={20} className="text-white" />
              </div>
              <span className="ml-2 text-lg font-bold text-dark-text">VidSpark AI</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href)
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150
                    ${isActive 
                      ? 'bg-primary text-white' 
                      : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-border/50'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon size={18} className="mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-dark-border p-4">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-dark-text">{state.user.email}</p>
                <p className="text-xs text-dark-text-secondary">{state.user.subscriptionTier} Plan</p>
              </div>
            </div>
            <div className="space-y-2">
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <Settings size={16} className="mr-2" />
                Settings
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start text-red-400 hover:text-red-300"
                onClick={() => navigate('/')}
              >
                <LogOut size={16} className="mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="lg:hidden h-16 border-b border-dark-border bg-dark-surface flex items-center px-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </Button>
          <div className="ml-4 flex items-center">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <VideoIcon size={14} className="text-white" />
            </div>
            <span className="ml-2 font-bold text-dark-text">VidSpark AI</span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}