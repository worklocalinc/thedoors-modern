import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Music, 
  Disc, 
  Mic2, 
  Calendar, 
  ChevronRight,
  Play,
  Menu,
  X
} from 'lucide-react'
import './App.css'

// The Doors data
const albums = [
  {
    title: "The Doors",
    year: "1967",
    cover: "/images/album-doors.jpg",
    fallback: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    songs: ["Break On Through", "Light My Fire", "The End"],
    description: "Their groundbreaking debut album featuring the iconic 'Light My Fire'"
  },
  {
    title: "Strange Days",
    year: "1967",
    cover: "/images/album-strange-days.jpg",
    fallback: "linear-gradient(135deg, #2d132c 0%, #801336 50%, #c72c41 100%)",
    songs: ["Strange Days", "People Are Strange", "Love Me Two Times"],
    description: "A darker, more experimental follow-up to their debut"
  },
  {
    title: "Waiting for the Sun",
    year: "1968",
    cover: "/images/album-waiting-for-sun.jpg",
    fallback: "linear-gradient(135deg, #f4a261 0%, #e76f51 50%, #e9c46a 100%)",
    songs: ["Hello, I Love You", "The Unknown Soldier", "Five to One"],
    description: "Their only #1 album featuring the hit single 'Hello, I Love You'"
  },
  {
    title: "Morrison Hotel",
    year: "1970",
    cover: "/images/album-morrison-hotel.jpg",
    fallback: "linear-gradient(135deg, #2a2a2a 0%, #8b4513 50%, #d2691e 100%)",
    songs: ["Roadhouse Blues", "Peace Frog", "Waiting for the Sun"],
    description: "A return to their blues-rock roots"
  },
  {
    title: "L.A. Woman",
    year: "1971",
    cover: "/images/album-la-woman.jpg",
    fallback: "linear-gradient(135deg, #1a1a2e 0%, #4a1c40 50%, #d4af37 100%)",
    songs: ["Riders on the Storm", "L.A. Woman", "Love Her Madly"],
    description: "Jim Morrison's final album with the band - a masterpiece"
  }
]

const members = [
  {
    name: "Jim Morrison",
    role: "Vocals",
    years: "1943-1971",
    image: "/images/jim-morrison.jpg",
    fallback: "linear-gradient(135deg, #1a1a2e 0%, #4a1c40 50%, #d4af37 100%)",
    bio: "The charismatic and controversial frontman known as 'The Lizard King'. His poetic lyrics and wild stage presence defined the band's image."
  },
  {
    name: "Ray Manzarek",
    role: "Keyboards",
    years: "1939-2013",
    image: "/images/ray-manzarek.jpg",
    fallback: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    bio: "The founding member whose unique keyboard bass lines and psychedelic organ sounds created The Doors' signature sound."
  },
  {
    name: "Robby Krieger",
    role: "Guitar",
    years: "1946-",
    image: "/images/robby-krieger.jpg",
    fallback: "linear-gradient(135deg, #2c3e50 0%, #4a6741 50%, #8b9a46 100%)",
    bio: "The innovative guitarist who blended flamenco, jazz, and rock styles. Wrote many of their hit songs including 'Light My Fire'."
  },
  {
    name: "John Densmore",
    role: "Drums",
    years: "1944-",
    image: "/images/john-densmore.jpg",
    fallback: "linear-gradient(135deg, #232526 0%, #414345 50%, #6b6b6b 100%)",
    bio: "The jazz-influenced drummer who provided the rhythmic foundation with his dynamic and precise playing style."
  }
]

const quotes = [
  {
    text: "There are things known and things unknown, and in between are the doors.",
    author: "Jim Morrison"
  },
  {
    text: "I see myself as a huge fiery comet, a shooting star.",
    author: "Jim Morrison"
  },
  {
    text: "Music is your only friend until the end.",
    author: "The Doors"
  }
]

function App() {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="logo" onClick={() => scrollToSection('home')}>
            <span className="logo-text">THE DOORS</span>
          </div>
          
          <div className="nav-links desktop">
            <button onClick={() => scrollToSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</button>
            <button onClick={() => scrollToSection('band')} className={activeSection === 'band' ? 'active' : ''}>Band</button>
            <button onClick={() => scrollToSection('discography')} className={activeSection === 'discography' ? 'active' : ''}>Discography</button>
            <button onClick={() => scrollToSection('legacy')} className={activeSection === 'legacy' ? 'active' : ''}>Legacy</button>
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <button onClick={() => scrollToSection('home')}>Home</button>
              <button onClick={() => scrollToSection('band')}>Band</button>
              <button onClick={() => scrollToSection('discography')}>Discography</button>
              <button onClick={() => scrollToSection('legacy')}>Legacy</button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
        </div>
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="hero-title">
              <span className="gradient-text">THE DOORS</span>
            </h1>
            <p className="hero-subtitle">The Lizard King & The Doors of Perception</p>
            <p className="hero-years">1965 — 1973</p>
          </motion.div>

          <motion.div 
            className="quote-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="quote"
              >
                <p className="quote-text">"{quotes[currentQuote].text}"</p>
                <p className="quote-author">— {quotes[currentQuote].author}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.button 
            className="scroll-btn"
            onClick={() => scrollToSection('band')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Explore <ChevronRight />
          </motion.button>
        </div>

        <div className="hero-visual">
          <div className="vinyl-record">
            <div className="vinyl-grooves"></div>
            <div className="vinyl-label">
              <span>THE DOORS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Band Members Section */}
      <section id="band" className="band-section">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">
              <Mic2 className="icon" />
              The Band
            </h2>
            <p className="section-subtitle">Four musicians who changed rock forever</p>
          </motion.div>

          <div className="members-grid">
            {members.map((member, index) => (
              <motion.div
                key={member.name}
                className="member-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="member-image-container" style={{ background: member.fallback }}>
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="member-image" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="member-overlay"></div>
                </div>
                <div className="member-info">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-years">{member.years}</p>
                  <p className="member-bio">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Discography Section */}
      <section id="discography" className="discography-section">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">
              <Disc className="icon" />
              Discography
            </h2>
            <p className="section-subtitle">Six studio albums that defined an era</p>
          </motion.div>

          <div className="albums-timeline">
            {albums.map((album, index) => (
              <motion.div
                key={album.title}
                className="album-item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="album-year">{album.year}</div>
                <div className="album-content">
                  <div className="album-cover-container" style={{ background: album.fallback }}>
                    <img 
                      src={album.cover} 
                      alt={album.title} 
                      className="album-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <motion.div 
                      className="album-play-overlay"
                      whileHover={{ opacity: 1 }}
                    >
                      <Play className="play-icon" />
                    </motion.div>
                  </div>
                  <div className="album-details">
                    <h3 className="album-title">{album.title}</h3>
                    <p className="album-description">{album.description}</p>
                    <div className="album-songs">
                      {album.songs.map(song => (
                        <span key={song} className="song-tag">
                          <Music className="song-icon" /> {song}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section id="legacy" className="legacy-section">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">
              <Calendar className="icon" />
              Legacy
            </h2>
          </motion.div>

          <div className="legacy-content">
            <motion.div 
              className="legacy-stats"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="stat-item">
                <span className="stat-number">100M+</span>
                <span className="stat-label">Records Sold</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">6</span>
                <span className="stat-label">Studio Albums</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">#1</span>
                <span className="stat-label">Billboard Hit</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Years of Influence</span>
              </div>
            </motion.div>

            <motion.p 
              className="legacy-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              The Doors were inducted into the Rock and Roll Hall of Fame in 1993. 
              Their music continues to inspire generations of musicians and fans worldwide. 
              Jim Morrison's poetry and the band's innovative sound created a legacy that 
              transcends time.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="gradient-text">THE DOORS</span>
          </div>
          <p className="footer-text">
            "When the music's over, turn out the lights"
          </p>
          <p className="footer-copyright">
            © 2024 The Doors Tribute. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
