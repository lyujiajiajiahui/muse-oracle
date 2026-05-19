import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, LogOut, Sparkles, Cloud, BookOpen, Clock, ChevronRight, Moon, X } from 'lucide-react'
import { useStore, useAuth } from '@/store/useStore'
import { formatDate, formatDateShort } from '@/utils/storage'
import type { TarotReading, DreamEntry } from '@/types'

export default function Profile() {
  const navigate = useNavigate()
  const { state, dispatch } = useStore()
  const { isLoggedIn, userName, login, logout } = useAuth()
  const [nameInput, setNameInput] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [activeTab, setActiveTab] = useState<'readings' | 'dreams'>('readings')
  const [selectedReading, setSelectedReading] = useState<TarotReading | null>(null)
  const [selectedDream, setSelectedDream] = useState<DreamEntry | null>(null)

  function handleLogin() {
    if (nameInput.trim()) {
      login(nameInput.trim())
      setShowLogin(false)
      setNameInput('')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto space-y-8 py-12 animate-fade-in">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
            <User className="w-10 h-10 text-gold" />
          </div>
          <h1 className="font-serif text-2xl text-gradient-gold">个人中心</h1>
          <p className="text-silvermuted text-sm">
            登录后可以保存占卜记录与梦境日记
          </p>
        </div>

        <div className="space-y-4">
          {!showLogin ? (
            <button
              onClick={() => setShowLogin(true)}
              className="w-full py-3 rounded-xl bg-gold/10 border border-gold/40 text-gold hover:bg-gold/20 transition-colors font-medium"
            >
              开始旅程
            </button>
          ) : (
            <div className="space-y-3 animate-slide-up">
              <input
                type="text"
                placeholder="你的名字"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 rounded-xl bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogin(false)}
                  className="flex-1 py-3 rounded-xl bg-voidlight border border-voidborder text-silvermuted text-sm hover:text-silver transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleLogin}
                  disabled={!nameInput.trim()}
                  className="flex-1 py-3 rounded-xl bg-gold/10 border border-gold/40 text-gold text-sm hover:bg-gold/20 transition-colors disabled:opacity-30"
                >
                  进入
                </button>
              </div>
            </div>
          )}

          <div className="p-4 rounded-xl bg-voidlight border border-voidborder space-y-3">
            <p className="text-xs text-silvermuted">无需注册，只需一个名字</p>
            <p className="text-xs text-silvermuted">所有数据保存在你的浏览器本地</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
          <span className="text-2xl font-serif text-gold">{userName.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-serif text-xl text-silver">{userName}</h1>
          <p className="text-xs text-silvermuted">
            {state.readings.length} 次占卜 · {state.dreamEntries.length} 个梦境
          </p>
        </div>
        <button
          onClick={logout}
          className="p-2 rounded-lg text-silvermuted hover:text-red-400 hover:bg-red-500/10 transition-colors"
          title="退出"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => { setActiveTab('readings'); setSelectedReading(null); setSelectedDream(null) }}
          className={`p-4 rounded-xl border transition-all text-left space-y-2 ${
            activeTab === 'readings' ? 'border-gold/30 bg-golddim' : 'border-voidborder bg-voidlight'
          }`}
        >
          <Moon className="w-5 h-5 text-gold" />
          <p className="text-2xl font-serif text-silver">{state.readings.length}</p>
          <p className="text-xs text-silvermuted">塔罗占卜</p>
        </button>
        <button
          onClick={() => { setActiveTab('dreams'); setSelectedReading(null); setSelectedDream(null) }}
          className={`p-4 rounded-xl border transition-all text-left space-y-2 ${
            activeTab === 'dreams' ? 'border-gold/30 bg-golddim' : 'border-voidborder bg-voidlight'
          }`}
        >
          <Cloud className="w-5 h-5 text-gold" />
          <p className="text-2xl font-serif text-silver">{state.dreamEntries.length}</p>
          <p className="text-xs text-silvermuted">梦境记录</p>
        </button>
      </div>

      {/* Readings Tab */}
      {activeTab === 'readings' && !selectedReading && (
        <div className="space-y-3">
          {state.readings.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-silvermuted mx-auto" />
              <p className="text-silvermuted text-sm">还没有占卜记录</p>
              <button
                onClick={() => navigate('/divination')}
                className="text-gold text-sm hover:underline"
              >
                去抽第一张牌
              </button>
            </div>
          ) : (
            state.readings.map(reading => (
              <button
                key={reading.id}
                onClick={() => setSelectedReading(reading)}
                className="w-full text-left p-4 rounded-xl bg-voidlight border border-voidborder hover:border-gold/20 transition-all group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-silver">
                        {reading.spreadType === 'single' ? '单张神谕' : reading.spreadType === 'three' ? '时间之流' : '简易十字'}
                      </span>
                      {reading.isPublic && (
                        <span className="text-[10px] bg-gold/10 text-gold px-1.5 py-0.5 rounded">已分享</span>
                      )}
                    </div>
                    <p className="text-xs text-silvermuted line-clamp-2">{reading.interpretation}</p>
                    <div className="flex items-center gap-2 text-[10px] text-silvermuted">
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(reading.date)}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-silvermuted group-hover:text-gold transition-colors shrink-0" />
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {/* Reading Detail */}
      {selectedReading && (
        <div className="space-y-4 animate-fade-in">
          <button
            onClick={() => setSelectedReading(null)}
            className="text-silvermuted text-sm hover:text-silver flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            返回列表
          </button>
          <div className="p-6 rounded-2xl bg-voidlight border border-voidborder space-y-4">
            <div className="flex items-center gap-2">
              <Moon className="w-4 h-4 text-gold" />
              <span className="text-sm text-silver font-medium">
                {selectedReading.spreadType === 'single' ? '单张神谕' : selectedReading.spreadType === 'three' ? '时间之流' : '简易十字'}
              </span>
              {selectedReading.isPublic && (
                <span className="text-[10px] bg-gold/10 text-gold px-2 py-0.5 rounded">已分享</span>
              )}
            </div>
            <p className="text-xs text-silvermuted">{formatDate(selectedReading.date)}</p>
            <div className="text-sm text-silver leading-relaxed whitespace-pre-line">
              {selectedReading.interpretation}
            </div>
          </div>
        </div>
      )}

      {/* Dreams Tab */}
      {activeTab === 'dreams' && !selectedDream && (
        <div className="space-y-3">
          {state.dreamEntries.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Cloud className="w-8 h-8 text-silvermuted mx-auto" />
              <p className="text-silvermuted text-sm">还没有梦境记录</p>
              <button
                onClick={() => navigate('/dream')}
                className="text-gold text-sm hover:underline"
              >
                去解梦室记录第一个梦
              </button>
            </div>
          ) : (
            state.dreamEntries.map(entry => (
              <button
                key={entry.id}
                onClick={() => setSelectedDream(entry)}
                className="w-full text-left p-4 rounded-xl bg-voidlight border border-voidborder hover:border-gold/20 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-silver font-medium truncate">{entry.title}</h4>
                      <span className="shrink-0 text-[10px] text-silvermuted bg-voidborder px-2 py-0.5 rounded">
                        {entry.inputMode === 'free' ? '自由' : entry.inputMode === 'guided' ? '引导' : '关键词'}
                      </span>
                    </div>
                    <p className="text-xs text-silvermuted line-clamp-2">{entry.content}</p>
                    <div className="flex flex-wrap gap-1">
                      {entry.emotionTags.slice(0, 3).map(e => (
                        <span key={e} className="text-[10px] text-goldmuted">{e}</span>
                      ))}
                      {entry.symbols.slice(0, 3).map(s => (
                        <span key={s} className="text-[10px] text-silvermuted">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[10px] text-silvermuted">{formatDateShort(entry.date)}</p>
                    <ChevronRight className="w-4 h-4 text-silvermuted group-hover:text-gold transition-colors ml-auto mt-1" />
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {/* Dream Detail */}
      {selectedDream && (
        <div className="space-y-4 animate-fade-in">
          <button
            onClick={() => setSelectedDream(null)}
            className="text-silvermuted text-sm hover:text-silver flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            返回列表
          </button>
          <div className="p-6 rounded-2xl bg-voidlight border border-voidborder space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="w-4 h-4 text-gold" />
                <h3 className="text-silver font-medium">{selectedDream.title}</h3>
              </div>
              <button
                onClick={() => {
                  dispatch({ type: 'DELETE_DREAM', payload: selectedDream.id })
                  setSelectedDream(null)
                }}
                className="p-2 rounded-lg text-silvermuted hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-silvermuted">{formatDate(selectedDream.date)}</p>
            <div className="flex flex-wrap gap-2">
              {selectedDream.emotionTags.map(e => (
                <span key={e} className="px-2 py-1 rounded-full bg-gold/10 text-gold text-xs border border-gold/20">{e}</span>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-void border border-voidborder">
              <p className="text-xs text-goldmuted mb-2">梦境内容</p>
              <p className="text-sm text-silver leading-relaxed whitespace-pre-line">{selectedDream.content}</p>
            </div>
            <div className="p-4 rounded-xl bg-void border border-voidborder">
              <p className="text-xs text-goldmuted mb-2">解读</p>
              <p className="text-sm text-silver leading-relaxed whitespace-pre-line">{selectedDream.interpretation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
