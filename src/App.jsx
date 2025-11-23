import { useEffect, useRef, useState } from 'react'
import './App.css'
import SoundManager from './sounds/SoundManager'

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [cookiePos, setCookiePos] = useState({ x: 0, y: 0 })
  const [buttonsPos, setButtonsPos] = useState({ upgrade: { x: 0, y: 0 }, reset: { x: 0, y: 0 } })
  const [isShaking, setIsShaking] = useState(false)
  const [showGlitch, setShowGlitch] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [notifications, setNotifications] = useState([])
  const [isInverted, setIsInverted] = useState(false)
  const [cookieSize, setCookieSize] = useState(1)
  const [buttonClickAttempts, setButtonClickAttempts] = useState(0)
  const [missedClicks, setMissedClicks] = useState(0) // Compteur des clics ratés
  const cookieRef = useRef(null)
  const soundManager = useRef(null)

  // Messages moqueurs pour le cookie
  const evilButtonMessages = [
    "Haha ! Tu pensais m'avoir ! 😈",
    "Trop lent, mon ami ! 🏃‍♂️💨",
    "Je suis plus rapide que toi ! ⚡",
    "Allez, encore un petit effort ! 💪",
    "Tu chauffes... mais pas assez ! 🔥",
    "Presque ! Essaie encore ! 🎯",
    "Je m'amuse trop bien ! 🤣",
    "Tu abandonnes déjà ? 🥱",
    "Cours plus vite ! 🏃‍♀️",
    "Impossible de m'attraper ! 👻"
  ]

  // Initialise le gestionnaire de sons
  useEffect(() => {
    soundManager.current = new SoundManager()
    return () => {
      if (soundManager.current) {
        soundManager.current.dispose()
      }
    }
  }, [])

  // Effets chaotiques visuels (sans changement de couleurs)
  useEffect(() => {
    if (missedClicks >= 3 && missedClicks < 8) {
      // Phase 1 : Glitch léger occasionnel
      const timer = setInterval(() => {
        setShowGlitch(true)
        setTimeout(() => setShowGlitch(false), 200)
      }, 3000)
      return () => clearInterval(timer)
      
    } else if (missedClicks >= 8 && missedClicks < 15) {
      // Phase 2 : Tremblements d'écran
      const timer = setInterval(() => {
        setIsShaking(true)
        setTimeout(() => setIsShaking(false), 300)
        
        // Glitch plus fréquent
        if (Math.random() < 0.4) {
          setShowGlitch(true)
          setTimeout(() => setShowGlitch(false), 150)
        }
      }, 2000)
      return () => clearInterval(timer)
      
    } else if (missedClicks >= 15 && missedClicks < 25) {
      // Phase 3 : Effets visuels intenses
      const timer = setInterval(() => {
        setIsShaking(true)
        setShowGlitch(true)
        
        // Inversion d'écran aléatoire (mais garde les couleurs normales)
        if (Math.random() < 0.3) {
          setIsInverted(true)
          setTimeout(() => setIsInverted(false), 800)
        }
        
        setTimeout(() => {
          setIsShaking(false)
          setShowGlitch(false)
        }, 400)
      }, 1200)
      
      // Sons chaotiques
      if (soundManager.current && soundEnabled) {
        const soundTimer = setInterval(() => {
          if (Math.random() < 0.5) {
            soundManager.current.playChaosSound()
          }
        }, 2500)
        return () => {
          clearInterval(timer)
          clearInterval(soundTimer)
        }
      }
      return () => clearInterval(timer)
      
    } else if (missedClicks >= 25) {
      // Phase 4 : CHAOS VISUEL TOTAL
      const timer = setInterval(() => {
        // Effets visuels extrêmes constants
        setIsShaking(true)
        setShowGlitch(true)
        
        // Inversion fréquente
        if (Math.random() < 0.6) {
          setIsInverted(prev => !prev)
        }
        
        setTimeout(() => {
          setIsShaking(false)
          setShowGlitch(false)
        }, 150)
      }, 600)
      
      // Sons de crash constants
      if (soundManager.current && soundEnabled) {
        const soundTimer = setInterval(() => {
          soundManager.current.playChaosSound()
        }, 1800)
        return () => {
          clearInterval(timer)
          clearInterval(soundTimer)
        }
      }
      return () => clearInterval(timer)
    }
  }, [missedClicks, soundEnabled])

  // Ajouter des notifications moqueuses
  function addMockingNotification(message) {
    const id = Date.now()
    const newNotif = {
      id,
      message,
      x: Math.random() * (window.innerWidth - 200),
      y: Math.random() * (window.innerHeight - 100)
    }
    
    setNotifications(prev => [...prev, newNotif])
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  // Le cookie bouge automatiquement dès le début !
  useEffect(() => {
    // Fonction pour obtenir la taille réelle du cookie selon l'écran
    const getCookieSize = () => {
      // Mobile (768px et moins) : 100px, Desktop : 160px
      return window.innerWidth <= 768 ? 100 : 160
    }
    
    // Position initiale au centre
    const initialSize = getCookieSize()
    setCookiePos({
      x: (window.innerWidth - initialSize) / 2,
      y: (window.innerHeight - initialSize) / 2,
    })
    
    let interval
    // Le cookie bouge constamment dans tous les sens !
    interval = setInterval(() => {
      // Taille dynamique selon l'écran
      const cookieSize = getCookieSize()
      const margin = 20 // Marge de sécurité minimale
      
      // Calcul sécurisé pour rester dans l'écran
      const minX = margin
      const maxX = window.innerWidth - cookieSize - margin
      const minY = margin
      const maxY = window.innerHeight - cookieSize - margin
      
      // S'assurer qu'on a assez d'espace
      const availableWidth = Math.max(100, maxX - minX)
      const availableHeight = Math.max(100, maxY - minY)
      
      setCookiePos({
        x: Math.max(minX, Math.min(maxX, minX + Math.random() * availableWidth)),
        y: Math.max(minY, Math.min(maxY, minY + Math.random() * availableHeight)),
      })
      
      // Change la taille aléatoirement (mais moins extrême)
      setCookieSize(0.9 + Math.random() * 0.2) // Entre 0.9 et 1.1 (plus stable)
      
      // Messages de provocation automatiques (moins fréquents)
      if (Math.random() < 0.15) {
        const provokeMessages = [
          "Attrape-moi si tu peux ! 😈",
          "Je cours partout ! ⚡",
          "Tu n'y arriveras jamais ! 🏃‍♂️💨",
          "Cours plus vite ! 😂",
          "Je ne m'arrête jamais ! 🏃‍♂️",
          "Vise bien ! 🎯"
        ]
        addMockingNotification(provokeMessages[Math.floor(Math.random() * provokeMessages.length)])
      }
    }, 400 + Math.random() * 300) // Timing plus vif (400-700ms)
    
    // Gestionnaire de redimensionnement pour garder le cookie dans l'écran
    const handleResize = () => {
      const cookieSize = getCookieSize()
      const margin = 20
      const maxX = window.innerWidth - cookieSize - margin
      const maxY = window.innerHeight - cookieSize - margin
      
      setCookiePos(prev => ({
        x: Math.max(margin, Math.min(maxX, prev.x)),
        y: Math.max(margin, Math.min(maxY, prev.y))
      }))
    }
    
    window.addEventListener('resize', handleResize)
    
    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, []) // Pas de dépendance, donc ça démarre dès le début

  // Les boutons bougent selon les clics ratés !
  useEffect(() => {
    let interval
    if (missedClicks >= 10) {
      interval = setInterval(() => {
        const maxX = 300
        const maxY = 100
        setButtonsPos({
          upgrade: {
            x: -maxX + Math.random() * (maxX * 2),
            y: -maxY + Math.random() * (maxY * 2)
          },
          reset: {
            x: -maxX + Math.random() * (maxX * 2),
            y: -maxY + Math.random() * (maxY * 2)
          }
        })
      }, 3000)
    } else {
      setButtonsPos({ upgrade: { x: 0, y: 0 }, reset: { x: 0, y: 0 } })
    }
    return () => clearInterval(interval)
  }, [missedClicks])

  // Nettoie les notifications automatiquement
  useEffect(() => {
    const cleanup = setInterval(() => {
      setNotifications(prev => prev.slice(-5)) // Garde max 5 notifications
    }, 5000)
    return () => clearInterval(cleanup)
  }, [])

  function handleCookieClick(e) {
    e.preventDefault()
    
    // SUCCESS ! Un seul clic réussi = VICTOIRE !
    setClicks(prev => prev + 1)
    addMockingNotification("🎉 INCROYABLE ! Tu as réussi à m'attraper !")
      
      // Son de victoire
      if (soundManager.current && soundEnabled) {
        soundManager.current.playClickSound()
      }
      
      // Redirection DIRECTE vers la page de félicitations
      setTimeout(() => {
        const felicitationsHTML = `
          <!DOCTYPE html>
          <html lang="fr">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🎉 FÉLICITATIONS ! 🎉</title>
            <style>
              body { 
                background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f9ca24);
                background-size: 400% 400%;
                animation: gradient 3s ease infinite;
                font-family: Arial, sans-serif;
                text-align: center;
                padding: 50px;
                color: white;
              }
              @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              h1 { font-size: 4rem; margin-bottom: 2rem; text-shadow: 3px 3px 6px rgba(0,0,0,0.5); }
              p { font-size: 1.5rem; margin: 1rem 0; }
              .emoji { font-size: 8rem; animation: bounce 1s infinite; }
              @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-20px); }
              }
              .button {
                background: #2ecc71;
                color: white;
                border: none;
                padding: 15px 30px;
                font-size: 1.2rem;
                border-radius: 25px;
                cursor: pointer;
                margin: 20px;
                transition: all 0.3s ease;
              }
              .button:hover { transform: scale(1.1); background: #27ae60; }
            </style>
          </head>
          <body>
            <div class="emoji">🏆</div>
            <h1>🎉 FÉLICITATIONS ! 🎉</h1>
            <p>Tu as réussi à attraper le Cookie Diabolique !</p>
            <p>🍪 Tu es officiellement un Maître Chasseur de Cookies ! 🍪</p>
            <p>Clics ratés : ${missedClicks}</p>
            <p>Peu de personnes arrivent à ce niveau de patience et de dextérité !</p>
            <button class="button" onclick="window.close()">🔄 Rejouer</button>
            <button class="button" onclick="window.open()">suivant</button>
          </body>
          </html>
        `
        const blob = new Blob([felicitationsHTML], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        window.open(url, '_blank')
      }, 800)
      
  }

  function toggleSound() {
    const newState = !soundEnabled
    setSoundEnabled(newState)
    if (soundManager.current) {
      soundManager.current.toggleSound()
    }
  }

  function resetGame() {
    setClicks(0)
    setCookiePos({ x: 0, y: 0 })
    setButtonsPos({ upgrade: { x: 0, y: 0 }, reset: { x: 0, y: 0 } })
    setButtonClickAttempts(0)
    setMissedClicks(0)
    setIsShaking(false)
    setShowGlitch(false)
    setNotifications([])
    setIsInverted(false)
    setCookieSize(1)
  }

  function handleUpgrade() {
    // Parfois le bouton fait l'inverse !
    if (clicks >= 8 && Math.random() < 0.5) {
      addMockingNotification("Ah ! Le bouton a décidé de faire l'inverse ! 🔄")
      setClicks(Math.max(0, clicks - 3))
    } else {
      setClicks(c => c + 3)
      addMockingNotification("3 clics gratuits ! (pour cette fois...) 🎁")
    }
  }

  // Emoji du cookie (toujours le même)
  function getCookieEmoji() {
    return "🍪" // Le cookie garde toujours son apparence normale
  }

  // Gestionnaire pour détecter les clics ratés
  function handleMissedClick(e) {
    setMissedClicks(prev => prev + 1)
    
    // Message moqueur pour les clics ratés
    const missedMessages = [
      "Raté ! 😂",
      "Tu touches à côté ! 🎯",
      "Pas là ! 😈",
      "Continue d'essayer ! 💪",
      "Trop lent ! ⚡",
      "Vise mieux ! 🎯"
    ]
    
    addMockingNotification(missedMessages[Math.floor(Math.random() * missedMessages.length)])
    
    // Son d'échec
    if (soundManager.current && soundEnabled) {
      soundManager.current.playLoseSound()
    }
  }

  // Message dynamique
  function getCurrentMessage() {
    if (missedClicks === 0) return "🎯 Essaie d'attraper le cookie qui bouge ! 😈"
    if (missedClicks < 5) return "😂 Raté ! Je bouge trop vite pour toi ! Continue d'essayer !"
    if (missedClicks < 10) return "🔥 Tu chauffes ! Mais je suis insaisissable ! ⚡"
    if (missedClicks < 15) return "💪 Impressionnant ! Tu ne lâches pas ! Vise bien !"
    if (missedClicks < 20) return "🎯 DERNIERS EFFORTS ! Tu peux y arriver !"
    return "🏆 TU ES CHAMPION DE LA PERSISTANCE ! Continue ! 🎉"
  }

  return (
    <div className={`app ${isShaking ? 'shake' : ''} ${showGlitch ? 'glitch' : ''} ${isInverted ? 'inverted' : ''}`}>
      {/* Interface utilisateur */}
      <header className="hud">
        <h1>🍪 Cookie Cauchemar</h1>
      </header>

      {/* Zone de jeu principale */}
      <main className="playfield" onClick={handleMissedClick}>
        {/* Le cookie cliquable qui bouge - C'EST LE GROS BOUTON CENTRAL ! */}
        <div
          ref={cookieRef}
          className={`cookie ${clicks >= 3 ? 'chaotic' : ''}`}
          onClick={(e) => {
            e.stopPropagation() // Empêche la propagation vers handleMissedClick
            handleCookieClick(e)
          }}
          style={{ 
            transform: `translate(${cookiePos.x}px, ${cookiePos.y}px) scale(${cookieSize})`,
            cursor: clicks >= 3 ? 'crosshair' : 'pointer'
          }}
          role="button"
          aria-label="Cookie diabolique à attraper"
          title={`Clics ratés: ${missedClicks} - Attrape-moi !`}
        >
          {getCookieEmoji()}
        </div>

        {/* Notifications moqueuses */}
        {notifications.map(notif => (
          <div
            key={notif.id}
            className="mocking-notification"
            style={{
              left: `${notif.x}px`,
              top: `${notif.y}px`
            }}
          >
            {notif.message}
          </div>
        ))}

        {/* Effets visuels de glitch */}
        {showGlitch && (
          <div className="glitch-lines">
            <div className="glitch-line" style={{top: '20%'}}></div>
            <div className="glitch-line" style={{top: '45%'}}></div>
            <div className="glitch-line" style={{top: '70%'}}></div>
          </div>
        )}

        {/* Overlay de chaos total */}
        {missedClicks >= 20 && (
          <div className="chaos-overlay">
            <div className="chaos-text">🌪️ CHAOS VISUEL ! 🌪️</div>
            <div className="static"></div>
          </div>
        )}
      </main>


    </div>
  )
}
