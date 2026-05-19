import { Routes, Route } from 'react-router-dom'
import { StoreProvider } from '@/store/useStore'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import Divination from '@/pages/Divination'
import DreamRoom from '@/pages/DreamRoom'
import Square from '@/pages/Square'
import Profile from '@/pages/Profile'

export default function App() {
  return (
    <StoreProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/divination" element={<Divination />} />
          <Route path="/dream" element={<DreamRoom />} />
          <Route path="/square" element={<Square />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </StoreProvider>
  )
}
