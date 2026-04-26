import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import MiniPlayer from './components/MiniPlayer'
import Home from './components/Home'
import Search from './components/Search'
import Artist from './components/Artist'
import './styles/globals.css'
import './App.css'

export default function App() {
  const [activeTrack, setActiveTrack] = useState(null)

  function handleTrackSelect(track) {
    if (activeTrack?.id === track.id) {
      setActiveTrack(null)
    } else {
      setActiveTrack(track)
    }
  }

  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ paddingBottom: activeTrack ? '90px' : '0' }}>
        <Routes>
          <Route path="/" element={<Home onTrackSelect={handleTrackSelect} activeTrack={activeTrack} />} />
          <Route path="/search" element={<Search onTrackSelect={handleTrackSelect} activeTrack={activeTrack} />} />
          <Route path="/artist/:id" element={<Artist onTrackSelect={handleTrackSelect} activeTrack={activeTrack} />} />
        </Routes>
      </main>
      {activeTrack && (
        <MiniPlayer track={activeTrack} onClose={() => setActiveTrack(null)} />
      )}
    </BrowserRouter>
  )
}
