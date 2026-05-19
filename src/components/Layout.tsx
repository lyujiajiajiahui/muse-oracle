import { NavLink, useLocation } from 'react-router-dom'
import { Sparkles, Moon, Cloud, Users, User } from 'lucide-react'
import { useAuth } from '@/store/useStore'

const navItems = [
  { path: '/', label: '今日一卡', icon: Sparkles },
  { path: '/divination', label: '占卜室', icon: Moon },
  { path: '/dream', label: '解梦室', icon: Cloud },
  { path: '/square', label: '广场', icon: Users },
  { path: '/profile', label: '个人中心', icon: User },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, userName } = useAuth()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-void flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-void/80 backdrop-blur-md border-b border-voidborder">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
            <span className="font-serif text-lg text-gradient-gold font-medium tracking-wide">
              Arcane Whispers
            </span>
          </NavLink>
          <div className="text-xs text-silvermuted">
            {isLoggedIn ? (
              <span>欢迎，<span className="text-gold">{userName}</span></span>
            ) : (
              <span className="italic">访客模式</span>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="sticky bottom-0 z-50 bg-void/90 backdrop-blur-md border-t border-voidborder md:hidden">
        <div className="flex justify-around py-2">
          {navItems.map(item => {
            const isActive = location.pathname === item.path
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                  isActive ? 'text-gold' : 'text-silvermuted hover:text-silver'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px]">{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Desktop Side Nav */}
      <div className="hidden md:flex fixed left-0 top-14 bottom-0 w-52 bg-void/50 border-r border-voidborder flex-col py-6 px-3">
        {navItems.map(item => {
          const isActive = location.pathname === item.path
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-golddim text-gold border border-gold/20'
                  : 'text-silvermuted hover:text-silver hover:bg-voidlight'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}
