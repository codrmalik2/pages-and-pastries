import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import Boxes from './components/Boxes.jsx'
import Partnership from './components/Partnership.jsx'
import Cafe from './components/Cafe.jsx'
import Footer from './components/Footer.jsx'
import BakerModal from './components/BakerModal.jsx'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <>
      <Navbar onJoin={openModal} />
      <main>
        <Hero />
        <Menu />
        <Boxes />
        <Partnership onJoin={openModal} />
        <Cafe />
      </main>
      <Footer />
      <BakerModal open={modalOpen} onClose={closeModal} />
    </>
  )
}
