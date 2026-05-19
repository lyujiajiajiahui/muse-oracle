import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { AppState, TarotReading, DreamEntry } from '@/types'
import { loadState, saveState, generateId } from '@/utils/storage'
import { generateCommunityReadings } from '@/data/mock'

type Action =
  | { type: 'LOGIN'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'ADD_READING'; payload: TarotReading }
  | { type: 'ADD_COMMUNITY_POST'; payload: TarotReading }
  | { type: 'TOGGLE_LIKE'; payload: string }
  | { type: 'ADD_DREAM'; payload: DreamEntry }
  | { type: 'DELETE_DREAM'; payload: string }

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, userName: action.payload, isLoggedIn: true }
    case 'LOGOUT':
      return { ...state, userName: '', isLoggedIn: false }
    case 'ADD_READING': {
      const newReadings = [action.payload, ...state.readings]
      return { ...state, readings: newReadings }
    }
    case 'ADD_COMMUNITY_POST': {
      const newComm = [action.payload, ...state.communityReadings]
      return { ...state, communityReadings: newComm }
    }
    case 'TOGGLE_LIKE': {
      const comm = state.communityReadings.map(r =>
        r.id === action.payload
          ? { ...r, likedByMe: !r.likedByMe, likes: r.likedByMe ? r.likes - 1 : r.likes + 1 }
          : r
      )
      return { ...state, communityReadings: comm }
    }
    case 'ADD_DREAM': {
      const newDreams = [action.payload, ...state.dreamEntries]
      return { ...state, dreamEntries: newDreams }
    }
    case 'DELETE_DREAM': {
      const filtered = state.dreamEntries.filter(d => d.id !== action.payload)
      return { ...state, dreamEntries: filtered }
    }
    default:
      return state
  }
}

const StoreContext = createContext<
  { state: AppState; dispatch: React.Dispatch<Action> } | null
>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    const saved = loadState()
    // Seed community readings if empty
    if (saved.communityReadings.length === 0) {
      saved.communityReadings = generateCommunityReadings()
    }
    return saved
  })

  useEffect(() => {
    saveState(state)
  }, [state])

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function useAuth() {
  const { state, dispatch } = useStore()
  return {
    isLoggedIn: state.isLoggedIn,
    userName: state.userName,
    login: (name: string) => dispatch({ type: 'LOGIN', payload: name }),
    logout: () => dispatch({ type: 'LOGOUT' }),
  }
}

export { generateId }
