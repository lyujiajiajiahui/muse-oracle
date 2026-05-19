export type TarotCard = {
  id: number
  name: string
  nameCN: string
  roman: string
  keywords: { upright: string[]; reversed: string[] }
  meaning: { upright: string; reversed: string }
  description: string
  element: string
  planet?: string
  zodiac?: string
  symbol: string // CSS geometric pattern description
}

export type SpreadType = 'single' | 'three' | 'celtic'

export type SpreadPosition = {
  index: number
  label: string
  description: string
}

export type DrawnCard = {
  card: TarotCard
  reversed: boolean
  position?: SpreadPosition
}

export type TarotReading = {
  id: string
  date: string
  spreadType: SpreadType
  cards: DrawnCard[]
  interpretation: string
  isPublic: boolean
  likes: number
  likedByMe: boolean
  postType?: 'tarot' | 'dream' | 'combined'
  title?: string
  emotionTags?: string[]
}

export type DreamInputMode = 'free' | 'guided' | 'keywords'

export type DreamSymbol = {
  id: string
  name: string
  category: string
  meanings: string[]
  psychology: string
  cultural?: string
  traditional?: string
}

export type DreamSymbolAnalysis = {
  name: string
  category: string
  icon: string
  brief: string
  interpretation: string
}

export type DreamAnalysisResult = {
  dreamRestoration: string
  coreSymbols: DreamSymbolAnalysis[]
  fullInterpretation: string
  insight: string
  suggestions: string[]
}

export type DreamEntry = {
  id: string
  date: string
  title: string
  content: string
  inputMode: DreamInputMode
  symbols: string[]
  interpretation: string
  analysis?: DreamAnalysisResult
  emotionTags: string[]
  lucidity: number // 0-10
}

export type ChatMessage = {
  role: 'system' | 'user'
  content: string
}

export type AppState = {
  // User
  userName: string
  isLoggedIn: boolean

  // Tarot
  readings: TarotReading[]

  // Dreams
  dreamEntries: DreamEntry[]

  // Community
  communityReadings: TarotReading[]
}
