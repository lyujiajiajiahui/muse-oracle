import { useState } from 'react'
import { Cloud, Send, BookOpen, Trash2, Save, RotateCcw, ChevronRight, Sparkles, X, Loader2, Tag, Fingerprint, Brain, Lightbulb, Wand2, Moon, Share2 } from 'lucide-react'
import { dreamSymbols, searchSymbols, getSymbolsByCategory, dreamCategories } from '@/data/dreams'
import { guidedQuestions, dreamEmotionTags, generateAnalysis } from '@/data/mock'
import { analyzeDream, drawGuidanceCard, combineDreamAndTarot } from '@/data/dreamEngine'
import { useStore, useAuth, generateId } from '@/store/useStore'
import { formatDate } from '@/utils/storage'
import type { DreamInputMode, DreamEntry, DreamAnalysisResult } from '@/types'
import GeometricSymbol from '@/components/GeometricSymbol'

export default function DreamRoom() {
  const { state, dispatch } = useStore()
  const { isLoggedIn } = useAuth()
  const [activeTab, setActiveTab] = useState<'interpret' | 'diary'>('interpret')

  // Interpretation state
  const [inputMode, setInputMode] = useState<DreamInputMode | null>(null)
  const [dreamContent, setDreamContent] = useState('')
  const [dreamTitle, setDreamTitle] = useState('')
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([])
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [guidedAnswers, setGuidedAnswers] = useState<string[]>([])
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof analyzeDream> | null>(null)
  const [analysisResult, setAnalysisResult] = useState<DreamAnalysisResult | null>(null)
  const [tarotCard, setTarotCard] = useState<{ card: { id: number; nameCN: string; name: string; roman: string; meaning: { upright: string; reversed: string }; symbol: string }; reversed: boolean } | null>(null)
  const [combinedResult, setCombinedResult] = useState<ReturnType<typeof combineDreamAndTarot> | null>(null)
  const [saved, setSaved] = useState(false)
  const [sharedToSquare, setSharedToSquare] = useState(false)

  // Diary state
  const [selectedEntry, setSelectedEntry] = useState<DreamEntry | null>(null)
  const [symbolSearch, setSymbolSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('全部')

  const filteredSymbols = symbolSearch
    ? searchSymbols(symbolSearch)
    : activeCategory === '全部'
      ? dreamSymbols
      : getSymbolsByCategory(activeCategory)

  function resetInterpretation() {
    setInputMode(null)
    setDreamContent('')
    setDreamTitle('')
    setSelectedSymbols([])
    setSelectedEmotions([])
    setCurrentQuestion(0)
    setGuidedAnswers([])
    setCurrentAnswer('')
    setIsGenerating(false)
    setResult(null)
    setAnalysisResult(null)
    setTarotCard(null)
    setCombinedResult(null)
    setSaved(false)
    setSharedToSquare(false)
  }

  function handleStartInterpretation() {
    let content = ''
    let symbols: string[] = []

    if (inputMode === 'free') {
      content = dreamContent
    } else if (inputMode === 'guided') {
      content = guidedAnswers.map((a, i) => `${guidedQuestions[i]}\n${a}`).join('\n\n')
    } else if (inputMode === 'keywords') {
      content = `梦中出现的核心意象：${selectedSymbols.join('、')}\n\n${dreamContent}`
      symbols = selectedSymbols
    }

    if (!content.trim()) return

    setIsGenerating(true)
    setTimeout(() => {
      const analysis = analyzeDream(content, symbols, selectedEmotions, inputMode!)
      const structured = generateAnalysis(content, symbols, selectedEmotions, inputMode!)
      setResult(analysis)
      setAnalysisResult(structured)
      setIsGenerating(false)
    }, 2000)
  }

  function handleDrawGuidanceCard() {
    const card = drawGuidanceCard()
    setTarotCard(card)
    if (result) {
      const combined = combineDreamAndTarot(result, card)
      setCombinedResult(combined)
    }
  }

  function handleShareToSquare() {
    if (!result) return
    const fullText = combinedResult
      ? result.fullInterpretation + '\n\n' + combinedResult.bridgeInterpretation
      : result.fullInterpretation
    dispatch({
      type: 'ADD_COMMUNITY_POST',
      payload: {
        id: generateId(),
        date: new Date().toISOString(),
        spreadType: 'single',
        cards: [],
        interpretation: fullText,
        isPublic: true,
        likes: 0,
        likedByMe: false,
        postType: combinedResult ? 'combined' : 'dream',
        title: dreamTitle || `梦境记录 · ${new Date().toLocaleDateString('zh-CN')}`,
        emotionTags: selectedEmotions,
      },
    })
    setSharedToSquare(true)
  }

  function handleSaveDream() {
    if (!result) return
    const entry: DreamEntry = {
      id: generateId(),
      date: new Date().toISOString(),
      title: dreamTitle || `梦境记录 · ${new Date().toLocaleDateString('zh-CN')}`,
      content: dreamContent || guidedAnswers.join('\n'),
      inputMode: inputMode!,
      symbols: result.detectedSymbols.map(s => s.symbol.name),
      interpretation: combinedResult
        ? result.fullInterpretation + '\n\n' + combinedResult.bridgeInterpretation
        : result.fullInterpretation,
      analysis: analysisResult || undefined,
      emotionTags: selectedEmotions,
      lucidity: Math.floor(Math.random() * 6) + 3,
    }
    dispatch({ type: 'ADD_DREAM', payload: entry })
    setSaved(true)
    setActiveTab('diary')
  }

  function handleGuidedNext() {
    if (!currentAnswer.trim()) return
    const newAnswers = [...guidedAnswers, currentAnswer]
    setGuidedAnswers(newAnswers)
    setCurrentAnswer('')
    if (currentQuestion < guidedQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setDreamContent(newAnswers.join('\n'))
    }
  }

  function toggleSymbol(name: string) {
    setSelectedSymbols(prev =>
      prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]
    )
  }

  function toggleEmotion(tag: string) {
    setSelectedEmotions(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const canInterpret =
    (inputMode === 'free' && dreamContent.trim().length > 10) ||
    (inputMode === 'guided' && guidedAnswers.length >= 3) ||
    (inputMode === 'keywords' && (selectedSymbols.length > 0 || dreamContent.trim().length > 5))

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <header className="text-center space-y-2">
        <h1 className="font-serif text-2xl md:text-3xl text-gradient-gold">解梦室</h1>
        <p className="text-silvermuted text-sm">记录梦境，倾听潜意识的低语</p>
      </header>

      {/* Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex bg-voidlight rounded-xl border border-voidborder p-1">
          <button
            onClick={() => setActiveTab('interpret')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'interpret'
                ? 'bg-golddim text-gold'
                : 'text-silvermuted hover:text-silver'
            }`}
          >
            <Cloud className="w-4 h-4" />
            解梦
          </button>
          <button
            onClick={() => setActiveTab('diary')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm transition-all ${
              activeTab === 'diary'
                ? 'bg-golddim text-gold'
                : 'text-silvermuted hover:text-silver'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            梦境日记
            {state.dreamEntries.length > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-voidborder rounded-full text-silvermuted">
                {state.dreamEntries.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Interpret Tab */}
      {activeTab === 'interpret' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {!inputMode && !result && (
            <div className="space-y-4">
              <p className="text-center text-silvermuted text-sm">选择一种方式，讲述你的梦</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setInputMode('free')}
                  className="dream-input-mode text-left space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Send className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-silver font-medium mb-1">自由书写</h3>
                    <p className="text-xs text-silvermuted leading-relaxed">
                      直接写下梦境的全部内容，让文字自然流淌
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setInputMode('guided')}
                  className="dream-input-mode text-left space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <ChevronRight className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-silver font-medium mb-1">引导对话</h3>
                    <p className="text-xs text-silvermuted leading-relaxed">
                      跟随问题逐步深入，像与知己聊天一样探索梦境
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setInputMode('keywords')}
                  className="dream-input-mode text-left space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                    <Tag className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-silver font-medium mb-1">意象选择</h3>
                    <p className="text-xs text-silvermuted leading-relaxed">
                      从梦境意象库中选择关键词，构建梦境地图
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {inputMode && !result && (
            <div className="space-y-4 animate-slide-up">
              {/* Mode Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {inputMode === 'free' && <Send className="w-4 h-4 text-gold" />}
                  {inputMode === 'guided' && <ChevronRight className="w-4 h-4 text-gold" />}
                  {inputMode === 'keywords' && <Tag className="w-4 h-4 text-gold" />}
                  <span className="text-sm text-silver">
                    {inputMode === 'free' && '自由书写'}
                    {inputMode === 'guided' && '引导对话'}
                    {inputMode === 'keywords' && '意象选择'}
                  </span>
                </div>
                <button
                  onClick={resetInterpretation}
                  className="text-xs text-silvermuted hover:text-silver flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  切换模式
                </button>
              </div>

              {/* Title Input */}
              <input
                type="text"
                placeholder="给这个梦起一个标题（可选）"
                value={dreamTitle}
                onChange={e => setDreamTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm focus:outline-none focus:border-gold/40 transition-colors"
              />

              {/* Free Mode */}
              {inputMode === 'free' && (
                <div className="space-y-3">
                  <textarea
                    value={dreamContent}
                    onChange={e => setDreamContent(e.target.value)}
                    placeholder="写下你的梦...

可以从这些角度开始：
· 梦发生在什么地方？
· 你遇到了谁？
· 最让你印象深刻的画面是什么？
· 醒来时的第一感受是什么？"
                    className="w-full h-64 px-4 py-4 rounded-xl bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm leading-relaxed resize-none focus:outline-none focus:border-gold/40 transition-colors"
                  />
                  <div className="text-xs text-silvermuted text-right">
                    {dreamContent.length} 字
                  </div>
                </div>
              )}

              {/* Guided Mode */}
              {inputMode === 'guided' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-silvermuted">
                    <div className="flex-1 h-1 bg-voidborder rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold/50 rounded-full transition-all"
                        style={{ width: `${((currentQuestion + 1) / guidedQuestions.length) * 100}%` }}
                      />
                    </div>
                    <span>{currentQuestion + 1} / {guidedQuestions.length}</span>
                  </div>

                  {currentQuestion < guidedQuestions.length && guidedAnswers.length <= currentQuestion && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-voidlight border border-voidborder">
                        <p className="text-sm text-silver leading-relaxed">
                          {guidedQuestions[currentQuestion]}
                        </p>
                      </div>
                      <textarea
                        value={currentAnswer}
                        onChange={e => setCurrentAnswer(e.target.value)}
                        placeholder="写下你的感受..."
                        className="w-full h-32 px-4 py-3 rounded-xl bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm resize-none focus:outline-none focus:border-gold/40 transition-colors"
                      />
                      <div className="flex justify-end">
                        <button
                          onClick={handleGuidedNext}
                          disabled={!currentAnswer.trim()}
                          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gold/10 border border-gold/30 text-gold text-sm hover:bg-gold/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          {currentQuestion < guidedQuestions.length - 1 ? '下一个问题' : '完成'}
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {guidedAnswers.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-xs text-silvermuted">已回答的问题</p>
                      {guidedAnswers.map((ans, i) => (
                        <div key={i} className="p-3 rounded-lg bg-voidlight border border-voidborder space-y-1">
                          <p className="text-xs text-goldmuted">{guidedQuestions[i]}</p>
                          <p className="text-sm text-silver">{ans}</p>
                        </div>
                      ))}
                      {guidedAnswers.length >= 3 && (
                        <p className="text-xs text-silvermuted text-center">
                          已收集足够信息，可以开始解读
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Keywords Mode */}
              {inputMode === 'keywords' && (
                <div className="space-y-4">
                  {/* Selected symbols */}
                  {selectedSymbols.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedSymbols.map(sym => (
                        <button
                          key={sym}
                          onClick={() => toggleSymbol(sym)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs hover:bg-gold/20 transition-colors"
                        >
                          {sym}
                          <X className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Search + Category */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="搜索意象..."
                      value={symbolSearch}
                      onChange={e => { setSymbolSearch(e.target.value); setActiveCategory('全部') }}
                      className="flex-1 px-4 py-2 rounded-lg bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm focus:outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dreamCategories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => { setActiveCategory(cat); setSymbolSearch('') }}
                        className={`px-3 py-1 rounded-full text-xs transition-colors ${
                          activeCategory === cat
                            ? 'bg-gold/20 text-gold border border-gold/30'
                            : 'bg-voidlight text-silvermuted border border-voidborder hover:text-silver'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Symbol Grid */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-64 overflow-y-auto p-1">
                    {filteredSymbols.map(sym => (
                      <button
                        key={sym.id}
                        onClick={() => toggleSymbol(sym.name)}
                        className={`px-2 py-2 rounded-lg text-xs text-center transition-all ${
                          selectedSymbols.includes(sym.name)
                            ? 'bg-gold/15 text-gold border border-gold/40'
                            : 'bg-voidlight text-silvermuted border border-voidborder hover:border-gold/20 hover:text-silver'
                        }`}
                      >
                        {sym.name}
                      </button>
                    ))}
                  </div>

                  {/* Supplementary text */}
                  <textarea
                    value={dreamContent}
                    onChange={e => setDreamContent(e.target.value)}
                    placeholder="补充描述梦境的情境与感受（可选）"
                    className="w-full h-24 px-4 py-3 rounded-xl bg-void border border-voidborder text-silver placeholder:text-silvermuted/50 text-sm resize-none focus:outline-none focus:border-gold/40 transition-colors"
                  />
                </div>
              )}

              {/* Emotion Tags */}
              <div className="space-y-2">
                <p className="text-xs text-silvermuted">标记这个梦带给你的情绪</p>
                <div className="flex flex-wrap gap-2">
                  {dreamEmotionTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleEmotion(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                        selectedEmotions.includes(tag)
                          ? 'bg-gold/20 text-gold border border-gold/40'
                          : 'bg-voidlight text-silvermuted border border-voidborder hover:text-silver'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-center pt-2">
                <button
                  onClick={handleStartInterpretation}
                  disabled={!canInterpret || isGenerating}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gold/10 border border-gold/40 text-gold hover:bg-gold/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>正在解梦...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span className="font-medium">开始解读</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Generating State */}
          {isGenerating && (
            <div className="py-16 flex flex-col items-center gap-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center animate-glow-pulse">
                <Loader2 className="w-8 h-8 text-gold animate-spin" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-silver text-sm">正在潜入潜意识的深处...</p>
                <p className="text-silvermuted text-xs">扫描意象、识别情绪模式、编织心理画像</p>
              </div>
            </div>
          )}

          {/* Result */}
          {analysisResult && !isGenerating && (
            <div className="space-y-6 animate-slide-up">
              {/* Dream Restoration */}
              <div className="p-5 rounded-2xl bg-voidlight border border-voidborder space-y-3">
                <div className="flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-gold" />
                  <h3 className="font-serif text-gold text-sm">梦境还原</h3>
                </div>
                <p className="text-sm text-silver leading-relaxed">{analysisResult.dreamRestoration}</p>
              </div>

              {/* Core Symbols */}
              {analysisResult.coreSymbols.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-gold" />
                    <h3 className="font-serif text-gold text-sm">核心意象解析</h3>
                  </div>
                  <div className="space-y-3">
                    {analysisResult.coreSymbols.map((sym, i) => (
                      <div key={i} className="p-4 rounded-xl bg-voidlight border border-voidborder space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{sym.icon}</span>
                          <span className="text-sm font-medium text-silver">{sym.name}</span>
                          <span className="text-[10px] text-silvermuted bg-voidborder px-2 py-0.5 rounded">{sym.category}</span>
                        </div>
                        <p className="text-xs text-goldmuted">{sym.brief}</p>
                        <p className="text-xs text-silvermuted leading-relaxed">{sym.interpretation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Interpretation */}
              <div className="p-5 rounded-2xl bg-voidlight border border-voidborder space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <h3 className="font-serif text-gold text-sm">完整解读</h3>
                </div>
                <div className="text-sm text-silver leading-[1.8] whitespace-pre-line">
                  {analysisResult.fullInterpretation}
                </div>
              </div>

              {/* Insight */}
              <div className="p-5 rounded-2xl bg-gold/5 border border-gold/20 text-center space-y-2">
                <p className="text-xs text-goldmuted uppercase tracking-wider">一句话洞察</p>
                <p className="text-sm font-serif text-gold leading-relaxed italic">
                  「{analysisResult.insight}」
                </p>
              </div>

              {/* Suggestions */}
              <div className="p-5 rounded-2xl bg-voidlight border border-voidborder space-y-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-gold" />
                  <h3 className="font-serif text-gold text-sm">给你的建议</h3>
                </div>
                <div className="space-y-3">
                  {analysisResult.suggestions.map((g, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-gold text-sm font-serif shrink-0">{i + 1}.</span>
                      <p className="text-sm text-silver leading-relaxed">{g}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tarot Guidance Card Section */}
              {!combinedResult && (
                <div className="p-6 rounded-2xl border border-gold/20 bg-gold/5 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gold/10 flex items-center justify-center">
                    <Wand2 className="w-6 h-6 text-gold" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-gold text-base">想要更深的指引？</h3>
                    <p className="text-sm text-silvermuted">抽一张塔罗牌，看看梦境之外，宇宙还有什么想告诉你</p>
                  </div>
                  <button
                    onClick={handleDrawGuidanceCard}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold/10 border border-gold/40 text-gold text-sm hover:bg-gold/20 transition-colors"
                  >
                    <Moon className="w-4 h-4" />
                    抽一张指引牌
                  </button>
                </div>
              )}

              {/* Combined Result */}
              {combinedResult && tarotCard && (
                <div className="space-y-4 animate-slide-up">
                  <div className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-gold" />
                    <h3 className="font-serif text-gold text-sm">梦境 × 塔罗 · 深层指引</h3>
                  </div>

                  {/* Tarot Card Mini */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-voidlight border border-voidborder">
                    <div className={`w-16 h-24 rounded-lg flex flex-col items-center justify-center p-2 border ${
                      tarotCard.reversed ? 'border-silvermuted/20 bg-voidborder' : 'border-gold/20 bg-voidlight'
                    }`}>
                      <span className="text-[8px] text-goldmuted font-serif">{tarotCard.card.roman}</span>
                      <GeometricSymbol symbol={tarotCard.card.symbol} className="flex-1" />
                      <span className="text-[8px] text-silvermuted">{tarotCard.reversed ? '逆位' : '正位'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-serif text-silver">{tarotCard.card.nameCN}</p>
                      <p className="text-[10px] text-silvermuted mt-1 line-clamp-3">
                        {tarotCard.reversed ? tarotCard.card.meaning.reversed : tarotCard.card.meaning.upright}
                      </p>
                    </div>
                  </div>

                  {/* Bridge Interpretation */}
                  <div className="p-5 rounded-2xl bg-voidlight border border-voidborder">
                    <div className="text-sm text-silver leading-[1.8] whitespace-pre-line">
                      {combinedResult.bridgeInterpretation}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 justify-center">
                <button
                  onClick={resetInterpretation}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-voidlight border border-voidborder text-silver text-sm hover:border-silver/30 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  再解一个梦
                </button>
                {!saved && isLoggedIn && (
                  <button
                    onClick={handleSaveDream}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold/10 border border-gold/30 text-gold text-sm hover:bg-gold/20 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    存入日记
                  </button>
                )}
                {saved && (
                  <span className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold/5 text-gold text-sm cursor-default">
                    已保存
                  </span>
                )}
                {!sharedToSquare && isLoggedIn && (
                  <button
                    onClick={handleShareToSquare}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-voidlight border border-voidborder text-silver text-sm hover:border-gold/30 hover:text-gold transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    分享到广场
                  </button>
                )}
                {sharedToSquare && (
                  <span className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-voidlight border border-voidborder text-silvermuted text-sm cursor-default">
                    已分享
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Diary Tab */}
      {activeTab === 'diary' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {selectedEntry ? (
            <div className="space-y-4 animate-fade-in">
              <button
                onClick={() => setSelectedEntry(null)}
                className="text-silvermuted text-sm hover:text-silver flex items-center gap-1"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                返回日记列表
              </button>

              <div className="p-6 rounded-2xl bg-voidlight border border-voidborder space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-silver text-lg">{selectedEntry.title}</h3>
                    <p className="text-xs text-silvermuted mt-1">
                      {formatDate(selectedEntry.date)} · {selectedEntry.inputMode === 'free' ? '自由书写' : selectedEntry.inputMode === 'guided' ? '引导对话' : '意象选择'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      dispatch({ type: 'DELETE_DREAM', payload: selectedEntry.id })
                      setSelectedEntry(null)
                    }}
                    className="p-2 rounded-lg text-silvermuted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedEntry.emotionTags.map(e => (
                    <span key={e} className="px-2 py-1 rounded-full bg-gold/10 text-gold text-xs border border-gold/20">{e}</span>
                  ))}
                  {selectedEntry.symbols.map(s => (
                    <span key={s} className="px-2 py-1 rounded-full bg-voidborder text-silvermuted text-xs">{s}</span>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-void border border-voidborder space-y-2">
                  <p className="text-xs text-goldmuted uppercase tracking-wider">梦境内容</p>
                  <p className="text-sm text-silver leading-relaxed whitespace-pre-line">{selectedEntry.content}</p>
                </div>

                {selectedEntry.analysis ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-void border border-voidborder space-y-2">
                      <p className="text-xs text-goldmuted uppercase tracking-wider">梦境还原</p>
                      <p className="text-sm text-silver leading-relaxed">{selectedEntry.analysis.dreamRestoration}</p>
                    </div>
                    {selectedEntry.analysis.coreSymbols.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs text-goldmuted uppercase tracking-wider">核心意象</p>
                        {selectedEntry.analysis.coreSymbols.map((sym, i) => (
                          <div key={i} className="p-3 rounded-lg bg-void border border-voidborder space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{sym.icon}</span>
                              <span className="text-sm font-medium text-silver">{sym.name}</span>
                              <span className="text-[10px] text-silvermuted bg-voidborder px-2 py-0.5 rounded">{sym.category}</span>
                            </div>
                            <p className="text-xs text-silvermuted leading-relaxed">{sym.interpretation}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="p-4 rounded-xl bg-void border border-voidborder space-y-2">
                      <p className="text-xs text-goldmuted uppercase tracking-wider">完整解读</p>
                      <p className="text-sm text-silver leading-relaxed whitespace-pre-line">{selectedEntry.analysis.fullInterpretation}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gold/5 border border-gold/20 text-center space-y-1">
                      <p className="text-xs text-goldmuted uppercase tracking-wider">一句话洞察</p>
                      <p className="text-sm font-serif text-gold leading-relaxed italic">「{selectedEntry.analysis.insight}」</p>
                    </div>
                    <div className="p-4 rounded-xl bg-void border border-voidborder space-y-2">
                      <p className="text-xs text-goldmuted uppercase tracking-wider">建议</p>
                      {selectedEntry.analysis.suggestions.map((s, i) => (
                        <p key={i} className="text-sm text-silver leading-relaxed">{i + 1}. {s}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-void border border-voidborder space-y-2">
                    <p className="text-xs text-goldmuted uppercase tracking-wider">解读</p>
                    <p className="text-sm text-silver leading-relaxed whitespace-pre-line">{selectedEntry.interpretation}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {state.dreamEntries.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-voidlight border border-voidborder flex items-center justify-center">
                    <Cloud className="w-8 h-8 text-silvermuted" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-silvermuted">还没有梦境记录</p>
                    <button
                      onClick={() => setActiveTab('interpret')}
                      className="text-gold text-sm hover:underline"
                    >
                      去解梦室记录第一个梦
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {state.dreamEntries.map(entry => (
                    <button
                      key={entry.id}
                      onClick={() => setSelectedEntry(entry)}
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
                          <p className="text-xs text-silvermuted line-clamp-2 leading-relaxed">{entry.content.slice(0, 80)}...</p>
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
                          <p className="text-[10px] text-silvermuted">
                            {new Date(entry.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
                          </p>
                          <ChevronRight className="w-4 h-4 text-silvermuted group-hover:text-gold transition-colors ml-auto mt-1" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
