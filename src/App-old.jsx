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
  const cookieRef = useRef(null)
  const soundManager = useRef(null)


  // Messages moqueurs pour le cookie
  const mockingMessages = [
    "Ah non ! Raté ! 😂",
    "Tu croyais vraiment l'avoir ? 🤭",
    "Trop lent ! ⚡",
    "Le cookie s'échappe ! 🏃‍♂️",
    "Essaie encore, si tu peux ! 😏",
    "Oups, désolé ! 🙃",
    "Tu n'arrives pas à suivre ? 🐌",
    "Le cookie n'a pas envie ! 😴",
    "Peut-être la prochaine fois... 🤷‍♂️",
    "Tu touches à côté ! 🎯"
  ]

  // Messages moqueurs spéciaux pour le bouton diabolique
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

  // Le chaos commence dès les premiers clics + apparition du bouton diabolique !
  useEffect(() => {
    if (clicks >= 3 && clicks < 8) {
      // Phase transition : effets légers
      const timer = setInterval(() => {
        setShowGlitch(true)
        setTimeout(() => setShowGlitch(false), 150)
      }, 4000)
      return () => clearInterval(timer)
    } else if (clicks >= 8) {
      // Phase chaos : tout bouge !
      const timer = setInterval(() => {
        setIsShaking(true)
        setTimeout(() => setIsShaking(false), 300)
      }, 2000)
      return () => clearInterval(timer)
    }
  }, [clicks])

  // Le cookie bouge automatiquement quand on atteint le mode chaos
  useEffect(() => {
    let interval
    if (clicks >= 3 && buttonClickAttempts >= 10) {
      // Mode super chaotique : le cookie bouge tout seul !
      interval = setInterval(() => {
        const maxX = window.innerWidth - 150
        const maxY = window.innerHeight - 200
        setCookiePos({
          x: Math.random() * Math.max(0, maxX),
          y: Math.random() * Math.max(0, maxY),
        })
        
        setCookieSize(0.6 + Math.random() * 1.2)
        
        // Parfois inverse les contrôles
        if (Math.random() < 0.4) {
          setIsInverted(true)
          setTimeout(() => setIsInverted(false), 1500)
        }
      }, 1200)
    }
    return () => clearInterval(interval)
  }, [clicks, buttonClickAttempts])

  // Les boutons bougent aléatoirement !
  useEffect(() => {
    let interval
    if (clicks >= 10) {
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
  }, [clicks])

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

  // Nettoie les notifications automatiquement
  useEffect(() => {
    const cleanup = setInterval(() => {
      setNotifications(prev => prev.slice(-5)) // Garde max 5 notifications
    }, 5000)
    return () => clearInterval(cleanup)
  }, [])

  function handleCookieClick(e) {
    e.preventDefault()
    
    // Après quelques clics, le cookie commence à esquiver !
    if (clicks >= 3) {
      // Le cookie esquive et se moque !
      setButtonClickAttempts(prev => prev + 1)
      
      // Position aléatoire dans la fenêtre
      const maxX = window.innerWidth - 150
      const maxY = window.innerHeight - 200
      setCookiePos({
        x: 50 + Math.random() * Math.max(0, maxX),
        y: 50 + Math.random() * Math.max(0, maxY)
      })
      
      // Change la taille pour être plus difficile à cliquer
      setCookieSize(0.7 + Math.random() * 0.8)
      
      // Messages d'encouragement progressifs
      let mockMessage
      if (buttonClickAttempts < 3) {
        mockMessage = evilButtonMessages[Math.floor(Math.random() * evilButtonMessages.length)]
      } else if (buttonClickAttempts < 7) {
        mockMessage = "Tu progresses ! Continue ! 🔥"
      } else if (buttonClickAttempts < 15) {
        mockMessage = "Presque là ! Plus que quelques tentatives ! 💪"
      } else if (buttonClickAttempts < 20) {
        mockMessage = "INCROYABLE ! Tu es très persistant ! 🎯"
      } else {
        mockMessage = "OK OK ! Tu mérites ta récompense ! 🏆"
      }
      
      addMockingNotification(mockMessage)
      
      // Effet visuel d'échappement
      const cookie = cookieRef.current
      if (cookie) {
        cookie.classList.add('escaping')
        setTimeout(() => {
          cookie.classList.remove('escaping')
        }, 600)
      }
      
      // Son moqueur
      if (soundManager.current && soundEnabled) {
        soundManager.current.playLoseSound()
      }
      
      // Après 20 tentatives, récompense !
      if (buttonClickAttempts >= 20) {
        setTimeout(() => {
          addMockingNotification("🎉 BRAVO ! Tu ne lâches jamais ! 🎁")
          setTimeout(() => {
            window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')
          }, 1500)
        }, 1000)
      }
      
      return
    }
    
    // Les premiers clics comptent normalement
    setClicks(c => c + 1)
    
    // Sons selon le nombre de clics
    if (soundManager.current && soundEnabled) {
      if (clicks < 2) {
        soundManager.current.playClickSound()
      } else {
        soundManager.current.playTransitionSound()
      }
    }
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

  // Gère le survol du bouton diabolique (il s'échappe !)
  function handleEvilButtonHover() {
    if (!evilButtonVisible) return
    
    setButtonClickAttempts(prev => prev + 1)
    
    // Position aléatoire dans la fenêtre (évite les bords)
    const maxX = window.innerWidth - 250
    const maxY = window.innerHeight - 120
    setEvilButtonPos({
      x: 50 + Math.random() * Math.max(0, maxX),
      y: 50 + Math.random() * Math.max(0, maxY)
    })
    
    // Messages d'encouragement progressifs
    let mockMessage
    if (buttonClickAttempts < 3) {
      mockMessage = evilButtonMessages[Math.floor(Math.random() * evilButtonMessages.length)]
    } else if (buttonClickAttempts < 7) {
      mockMessage = "Tu progresses ! Continue ! 🔥"
    } else if (buttonClickAttempts < 9) {
      mockMessage = "Presque là ! Plus que quelques tentatives ! 💪"
    } else {
      mockMessage = "DERNIÈRE CHANCE ! Tu peux le faire ! 🎯"
    }
    
    addMockingNotification(mockMessage)
    
    // Son moqueur
    if (soundManager.current && soundEnabled) {
      soundManager.current.playLoseSound()
    }
  }

  // Si le joueur réussit VRAIMENT à cliquer le bouton (miracle !)
  function handleEvilButtonClick(e) {
    e.stopPropagation()
    
    if (buttonClickAttempts >= 10) {
      // Félicitations et redirection surprise !
      addMockingNotification("🎉 INCROYABLE ! Tu as réussi ! �")
      addMockingNotification("🎁 Voici ta récompense... 😈")
      
      if (soundManager.current && soundEnabled) {
        soundManager.current.playClickSound()
      }
      
      setTimeout(() => {
        // Rick Roll classique ! 😈
        window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')
      }, 2000)
    } else {
      // Encore trop facile, il bouge !
      handleEvilButtonHover()
      addMockingNotification(`Encore ${10 - buttonClickAttempts} tentatives ! Ne lâche pas ! �`)
    }
  }

  // Emoji du cookie selon le nombre de clics
  function getCookieEmoji() {
    if (clicks < 3) return "🍪"
    if (clicks < 8) return "😐"
    if (clicks < 15) return "😵"
    return "👹"
  }

  // Message dynamique
  function getCurrentMessage() {
    if (clicks < 3) return "Clique sur le cookie ! Facile non ? 😊"
    if (buttonClickAttempts === 0) return "🎯 Maintenant essaie de me cliquer ! 😈"
    if (buttonClickAttempts < 5) return "😂 Trop lent ! Je m'échappe ! Continue d'essayer !"
    if (buttonClickAttempts < 10) return "🔥 Tu chauffes ! Encore quelques tentatives !"
    if (buttonClickAttempts < 15) return "💪 Impressionnant ! Tu ne lâches pas !"
    if (buttonClickAttempts < 20) return "🎯 DERNIERS EFFORTS ! Tu y es presque !"
    return "🏆 TU ES CHAMPION DE LA PERSISTANCE ! 🎉"
  }

  // Message dynamique
  function getCurrentMessage() {
    if (clicks < 3) return "Clique sur le cookie ! Facile non ? 😊"
    if (clicks < 8) return "Hmm, quelque chose change... 🤔"
    if (clicks < 15) return "LE COOKIE DEVIENT FOU ! 🤪"
    return "CHAOS TOTAL ! TOUT BOUGE ! �"
  }

  return (
    <div className={`app ${isShaking ? 'shake' : ''} ${showGlitch ? 'glitch' : ''} ${isInverted ? 'inverted' : ''}`}>
      {/* Interface utilisateur */}
      <header className="hud">
        <h1>🍪 Cookie Cauchemar</h1>
        <div className="stats">
          <div className="chaos-level">
            {clicks < 3 ? '😊 Tout va bien...' : clicks < 8 ? '🤔 Quelque chose cloche' : clicks < 15 ? '😵 Ça devient bizarre' : '👹 CHAOS TOTAL'}
          </div>
        </div>
      </header>

      {/* Zone de jeu principale */}
      <main className="playfield">
        {/* Message dynamique */}
        <div className="message">{getCurrentMessage()}</div>

        {/* Le cookie cliquable qui bouge */}
        <div
          ref={cookieRef}
          className={`cookie ${clicks >= 8 ? 'chaotic' : ''}`}
          onClick={handleCookieClick}
          style={{ 
            transform: `translate(${cookiePos.x}px, ${cookiePos.y}px) scale(${cookieSize})`,
            cursor: clicks >= 10 ? 'none' : 'pointer'
          }}
          role="button"
          aria-label="cookie à cliquer"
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



        {/* Overlay de chaos total */}
        {clicks >= 20 && (
          <div className="chaos-overlay">
            <div className="chaos-text">🌪️ CHAOS TOTAL ! 🌪️</div>
            <div className="static"></div>
          </div>
        )}
      </main>

      {/* Boutique et contrôles qui bougent ! */}
      <footer className="controls">
        <button 
          className="upgrade-btn" 
          onClick={handleUpgrade}
          style={{
            transform: `translate(${buttonsPos.upgrade.x}px, ${buttonsPos.upgrade.y}px)`
          }}
        >
          +3 Clics (ou pas...) 🎲
        </button>
        <button 
          className="reset-btn" 
          onClick={resetGame}
          style={{
            transform: `translate(${buttonsPos.reset.x}px, ${buttonsPos.reset.y}px)`
          }}
        >
          🔄 Recommencer
        </button>
        <button 
          className={`sound-btn ${soundEnabled ? 'enabled' : 'disabled'}`}
          onClick={toggleSound}
          title="Activer/Désactiver le son"
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
      </footer>
    </div>
  )
}
