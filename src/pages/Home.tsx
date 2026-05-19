import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, ArrowRight, Cloud, Moon } from 'lucide-react'
import { tarotDeck } from '@/data/tarot'
import type { TarotCard } from '@/types'
import GeometricSymbol from '@/components/GeometricSymbol'

export default function Home() {
  const navigate = useNavigate()
  const [dailyCard, setDailyCard] = useState<{ card: TarotCard; reversed: boolean } | null>(null)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    // Use date seed for consistent daily card
    const today = new Date().toDateString()
    const seed = today.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    const cardIdx = seed % tarotDeck.length
    const reversed = (seed % 100) > 60
    setDailyCard({ card: tarotDeck[cardIdx], reversed })
  }, [])

  if (!dailyCard) return null

  const { card, reversed } = dailyCard
  const meaning = reversed ? card.meaning.reversed : card.meaning.upright

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero */}
      <section className="text-center space-y-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl text-gradient-gold tracking-wide">
          今日一卡
        </h1>
        <p className="text-silvermuted text-sm max-w-md mx-auto leading-relaxed">
          每一天，宇宙都会通过一张牌向你低语。
          <br />
          不是预言，而是一面映照当下的镜子。
        </p>
      </section>

      {/* Daily Card */}
      <section className="flex flex-col items-center gap-8">
        <div
          className={`relative w-64 h-96 cursor-pointer transition-all duration-700 ${
            flipped ? '' : 'hover:scale-[1.02]'
          }`}
          style={{ perspective: '1000px' }}
          onClick={() => setFlipped(true)}
        >
          <div
            className={`relative w-full h-full transition-transform duration-700 ${
              flipped ? '[transform:rotateY(180deg)]' : ''
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Card Back */}
            <div className="absolute inset-0 card-back rounded-xl"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="card-back-inner" />
            </div>

            {/* Card Front */}
            <div
              className="absolute inset-0 bg-voidlight rounded-xl gold-border p-5 flex flex-col items-center justify-between"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="text-center space-y-1">
                <p className="text-xs text-goldmuted font-serif">{card.roman}</p>
                <h3 className="text-lg font-serif text-silver">{card.nameCN}</h3>
                <p className="text-[10px] text-silvermuted uppercase tracking-widest">{card.name}</p>
                {reversed && (
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] bg-gold/10 text-gold rounded">逆位</span>
                )}
              </div>

              <GeometricSymbol symbol={card.symbol} className="flex-1" />

              <div className="text-center space-y-2">
                <p className="text-[10px] text-silvermuted">
                  {card.element}{card.planet ? ` · ${card.planet}` : ''}
                </p>
              </div>
            </div>
          </div>
        </div>

        {!flipped && (
          <p className="text-silvermuted text-sm animate-pulse">点击翻牌</p>
        )}

        {flipped && (
          <div className="max-w-md w-full space-y-6 animate-slide-up">
            <div className="p-5 rounded-xl bg-voidlight border border-voidborder space-y-3">
              <h4 className="font-serif text-gold text-sm">
                {reversed ? '逆位' : '正位'} · {card.nameCN}
              </h4>
              <p className="text-sm text-silver leading-relaxed">{meaning}</p>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/divination')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold/10 border border-gold/30 text-gold text-sm hover:bg-gold/20 transition-colors"
              >
                <Moon className="w-4 h-4" />
                去占卜室
              </button>
              <button
                onClick={() => navigate('/dream')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-voidlight border border-voidborder text-silver text-sm hover:border-silver/30 transition-colors"
              >
                <Cloud className="w-4 h-4" />
                去解梦
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
        <div
          onClick={() => navigate('/divination')}
          className="p-6 rounded-xl bg-voidlight border border-voidborder cursor-pointer hover:border-gold/20 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <Moon className="w-6 h-6 text-gold/70" />
            <ArrowRight className="w-4 h-4 text-silvermuted group-hover:text-gold transition-colors" />
          </div>
          <h3 className="font-serif text-silver text-lg mb-1">占卜室</h3>
          <p className="text-sm text-silvermuted">抽一张牌，让直觉引领你穿越迷雾</p>
        </div>

        <div
          onClick={() => navigate('/dream')}
          className="p-6 rounded-xl bg-voidlight border border-voidborder cursor-pointer hover:border-gold/20 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <Cloud className="w-6 h-6 text-gold/70" />
            <ArrowRight className="w-4 h-4 text-silvermuted group-hover:text-gold transition-colors" />
          </div>
          <h3 className="font-serif text-silver text-lg mb-1">解梦室</h3>
          <p className="text-sm text-silvermuted">记录梦境，解读潜意识深处的讯息</p>
        </div>
      </section>
    </div>
  )
}
