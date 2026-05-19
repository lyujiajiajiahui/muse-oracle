import { useState } from 'react'
import { Heart, Moon, Sparkles, Clock, Cloud, Wand2, Tag } from 'lucide-react'
import { useStore, useAuth } from '@/store/useStore'
import { formatDateShort } from '@/utils/storage'

export default function Square() {
  const { state, dispatch } = useStore()
  const { isLoggedIn } = useAuth()
  const [filter, setFilter] = useState<'all' | 'tarot' | 'dream' | 'combined'>('all')

  const filtered = state.communityReadings.filter(r => {
    if (filter === 'all') return true
    if (filter === 'tarot') return !r.postType || r.postType === 'tarot'
    return r.postType === filter
  })

  function getPostIcon(reading: typeof filtered[0]) {
    if (reading.postType === 'dream') return Cloud
    if (reading.postType === 'combined') return Wand2
    return Moon
  }

  function getPostLabel(reading: typeof filtered[0]) {
    if (reading.postType === 'dream') return '梦境'
    if (reading.postType === 'combined') return '组合解读'
    return reading.spreadType === 'single' ? '单张神谕' : reading.spreadType === 'three' ? '时间之流' : '简易十字'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="text-center space-y-2">
        <h1 className="font-serif text-2xl md:text-3xl text-gradient-gold">广场</h1>
        <p className="text-silvermuted text-sm">看看其他人的牌阵、梦境与感悟</p>
      </header>

      {/* Filter */}
      <div className="flex justify-center">
        <div className="inline-flex bg-voidlight rounded-xl border border-voidborder p-1 gap-1">
          {([
            { key: 'all', label: '全部' },
            { key: 'tarot', label: '塔罗' },
            { key: 'dream', label: '梦境' },
            { key: 'combined', label: '组合' },
          ] as const).map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                filter === f.key
                  ? 'bg-golddim text-gold'
                  : 'text-silvermuted hover:text-silver'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Post List */}
      <div className="max-w-2xl mx-auto space-y-4">
        {filtered.map(reading => {
          const PostIcon = getPostIcon(reading)
          return (
            <div
              key={reading.id}
              className="p-5 rounded-2xl bg-voidlight border border-voidborder space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-silver">匿名旅人</p>
                    <div className="flex items-center gap-2 text-[10px] text-silvermuted">
                      <Clock className="w-3 h-3" />
                      <span>{formatDateShort(reading.date)}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <PostIcon className="w-3 h-3" />
                        {getPostLabel(reading)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Title for dream/combined posts */}
              {reading.title && (
                <h4 className="font-serif text-gold text-sm">{reading.title}</h4>
              )}

              <p className="text-sm text-silver leading-relaxed whitespace-pre-line">
                {reading.interpretation}
              </p>

              {/* Emotion tags */}
              {reading.emotionTags && reading.emotionTags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {reading.emotionTags.map(e => (
                    <span key={e} className="px-2 py-0.5 text-[10px] bg-gold/10 text-gold rounded-full border border-gold/20">{e}</span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-voidborder">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!isLoggedIn) return
                      dispatch({ type: 'TOGGLE_LIKE', payload: reading.id })
                    }}
                    disabled={!isLoggedIn}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all ${
                      reading.likedByMe
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                        : 'bg-voidborder text-silvermuted border border-transparent hover:text-red-400'
                    } disabled:opacity-50`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${reading.likedByMe ? 'fill-current' : ''}`} />
                    <span>{reading.likes}</span>
                  </button>
                </div>
                {!isLoggedIn && (
                  <p className="text-[10px] text-silvermuted">登录后可点亮</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
