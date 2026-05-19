import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shuffle, RotateCcw, Share2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react'
import { drawSpread, tarotDeck } from '@/data/tarot'
import { generateMockTarotInterpretation } from '@/data/mock'
import { useStore, useAuth, generateId } from '@/store/useStore'
import type { DrawnCard, SpreadType } from '@/types'
import GeometricSymbol from '@/components/GeometricSymbol'

const spreadOptions: { type: SpreadType; label: string; desc: string; count: number }[] = [
  { type: 'single', label: '单张神谕', desc: '一张牌，直指核心', count: 1 },
  { type: 'three', label: '时间之流', desc: '过去 · 现在 · 未来', count: 3 },
  { type: 'celtic', label: '简易十字', desc: '五张牌的全息投影', count: 5 },
]

const spreadPositions: Record<SpreadType, string[]> = {
  single: ['核心讯息'],
  three: ['过去', '现在', '未来'],
  celtic: ['当下处境', '阻碍/助力', '潜意识根源', '近期过去', '可能走向'],
}

export default function Divination() {
  const navigate = useNavigate()
  const { dispatch } = useStore()
  const { isLoggedIn } = useAuth()
  const [spreadType, setSpreadType] = useState<SpreadType>('single')
  const [step, setStep] = useState<'select' | 'draw' | 'reveal' | 'result'>('select')
  const [cards, setCards] = useState<DrawnCard[]>([])
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [interpretation, setInterpretation] = useState('')
  const [shared, setShared] = useState(false)
  const [showAllCards, setShowAllCards] = useState(false)

  function handleDraw() {
    const drawn = drawSpread(spreadType).map((d, i) => ({
      card: d.card,
      reversed: d.reversed,
      position: { index: i, label: spreadPositions[spreadType][i], description: '' },
    }))
    setCards(drawn)
    setStep('draw')
    setRevealed(new Set())
    setShared(false)
  }

  function handleReveal(index: number) {
    const newRevealed = new Set(revealed)
    newRevealed.add(index)
    setRevealed(newRevealed)

    if (newRevealed.size === cards.length) {
      const interp = generateMockTarotInterpretation(cards, spreadType)
      setInterpretation(interp)
      setStep('result')

      if (isLoggedIn) {
        dispatch({
          type: 'ADD_READING',
          payload: {
            id: generateId(),
            date: new Date().toISOString(),
            spreadType,
            cards,
            interpretation: interp,
            isPublic: false,
            likes: 0,
            likedByMe: false,
          },
        })
      }
    } else {
      setStep('reveal')
    }
  }

  function handleShare() {
    dispatch({
      type: 'ADD_READING',
      payload: {
        id: generateId(),
        date: new Date().toISOString(),
        spreadType,
        cards,
        interpretation,
        isPublic: true,
        likes: 0,
        likedByMe: false,
      },
    })
    setShared(true)
  }

  function handleReset() {
    setStep('select')
    setCards([])
    setRevealed(new Set())
    setInterpretation('')
    setShared(false)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="text-center space-y-2">
        <h1 className="font-serif text-2xl md:text-3xl text-gradient-gold">占卜室</h1>
        <p className="text-silvermuted text-sm">选择一个牌阵，让直觉引领你</p>
      </header>

      {step === 'select' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spreadOptions.map(opt => (
              <button
                key={opt.type}
                onClick={() => setSpreadType(opt.type)}
                className={`p-5 rounded-xl border transition-all text-left space-y-2 ${
                  spreadType === opt.type
                    ? 'border-gold/40 bg-golddim'
                    : 'border-voidborder bg-voidlight hover:border-gold/20'
                }`}
              >
                <h3 className="font-serif text-silver">{opt.label}</h3>
                <p className="text-xs text-silvermuted">{opt.desc}</p>
                <div className="flex gap-1 pt-1">
                  {Array.from({ length: opt.count }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-6 h-8 rounded-sm border ${
                        spreadType === opt.type ? 'border-gold/40' : 'border-voidborder'
                      }`}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleDraw}
              className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gold/10 border border-gold/40 text-gold hover:bg-gold/20 transition-all"
            >
              <Shuffle className="w-5 h-5" />
              <span className="font-medium">开始抽牌</span>
            </button>
          </div>
        </div>
      )}

      {(step === 'draw' || step === 'reveal' || step === 'result') && (
        <div className="space-y-8">
          {/* Cards */}
          <div className={`flex flex-wrap justify-center gap-4 ${
            cards.length === 1 ? '' : 'md:gap-6'
          }`}>
            {cards.map((drawn, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <span className="text-xs text-silvermuted uppercase tracking-wider">
                  {drawn.position?.label}
                </span>

                <div
                  className="relative w-44 h-64 cursor-pointer"
                  style={{ perspective: '800px' }}
                  onClick={() => !revealed.has(i) && handleReveal(i)}
                >
                  <div
                    className={`relative w-full h-full transition-transform duration-700 ${
                      revealed.has(i) ? '[transform:rotateY(180deg)]' : ''
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Back */}
                    <div
                      className="absolute inset-0 card-back rounded-lg"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="card-back-inner" />
                    </div>

                    {/* Front */}
                    <div
                      className={`absolute inset-0 rounded-lg p-4 flex flex-col items-center justify-between ${
                        drawn.reversed ? 'bg-voidborder' : 'bg-voidlight'
                      } border ${drawn.reversed ? 'border-silvermuted/20' : 'border-gold/20'}`}
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="text-center space-y-0.5">
                        <p className="text-[10px] text-goldmuted font-serif">{drawn.card.roman}</p>
                        <h4 className="text-sm font-serif text-silver">{drawn.card.nameCN}</h4>
                        {drawn.reversed && (
                          <span className="text-[9px] text-silvermuted">逆位</span>
                        )}
                      </div>
                      <GeometricSymbol symbol={drawn.card.symbol} />
                      <div className="text-[9px] text-silvermuted">{drawn.card.element}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {step === 'reveal' && (
            <p className="text-center text-silvermuted text-sm animate-pulse">
              点击剩余的牌翻开
            </p>
          )}

          {step === 'result' && (
            <div className="max-w-2xl mx-auto space-y-6 animate-slide-up">
              {/* Interpretation */}
              <div className="p-6 rounded-xl bg-voidlight border border-voidborder space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <h3 className="font-serif text-gold text-sm">牌意解读</h3>
                </div>
                <div className="text-sm text-silver leading-relaxed whitespace-pre-line">
                  {interpretation}
                </div>
              </div>

              {/* Card Details */}
              <div className="border border-voidborder rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowAllCards(!showAllCards)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-voidlight text-silvermuted text-sm hover:text-silver transition-colors"
                >
                  <span>查看每张牌详情</span>
                  {showAllCards ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showAllCards && (
                  <div className="divide-y divide-voidborder">
                    {cards.map((drawn, i) => (
                      <div key={i} className="p-4 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-goldmuted">{drawn.position?.label}</span>
                          <span className="text-sm text-silver font-medium">{drawn.card.nameCN}</span>
                          {drawn.reversed && <span className="text-[10px] text-silvermuted">逆位</span>}
                        </div>
                        <p className="text-xs text-silvermuted leading-relaxed">
                          {drawn.reversed ? drawn.card.meaning.reversed : drawn.card.meaning.upright}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {(drawn.reversed ? drawn.card.keywords.reversed : drawn.card.keywords.upright).map(k => (
                            <span key={k} className="px-2 py-0.5 text-[10px] bg-voidborder rounded text-silvermuted">{k}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-voidlight border border-voidborder text-silver text-sm hover:border-silver/30 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  重新抽牌
                </button>
                {isLoggedIn && (
                  <button
                    onClick={handleShare}
                    disabled={shared}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm transition-colors ${
                      shared
                        ? 'bg-gold/20 text-gold cursor-default'
                        : 'bg-gold/10 border border-gold/30 text-gold hover:bg-gold/20'
                    }`}
                  >
                    <Share2 className="w-4 h-4" />
                    {shared ? '已分享' : '分享到广场'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
