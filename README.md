# 🍪 Cookie Cauchemar

Un jeu Cookie Clicker qui devient progressivement **chaotique** et **effrayant** !

## 🎮 Concept

Cookie Cauchemar mélange Cookie Clicker classique avec des éléments de chaos inspirés de "There Is No Game" :

1. **Phase Normale** (0-14 points) : Cookie clicker classique et rassurant
2. **Phase Transition** (15-34 points) : Premiers signes inquiétants, effets visuels
3. **Phase Chaos** (35-79 points) : Le cookie bouge, évite les clics, score instable
4. **Phase Cauchemar** (80+ points) : Interface incontrôlable, effets terrifiants

## 🚀 Comment lancer le jeu

```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Construire pour la production
npm run build
```

## 🎯 Fonctionnalités

- **Phases progressives** avec mécaniques différentes
- **Effets visuels** : glitch, tremblements, animations
- **Sons générés** via Web Audio API (pas de fichiers audio)
- **Responsive design** pour mobile et desktop
- **Accessibilité** : option pour réduire les animations

## 🛠️ Structure du projet

```
src/
├── App.jsx           # Composant principal avec logique du jeu
├── App.css          # Styles et animations
├── index.css        # Reset CSS global
├── sounds/
│   └── SoundManager.js  # Génération de sons
└── main.jsx         # Point d'entrée React
```

## 🎨 Personnalisation

### Modifier les seuils de phases
Dans `App.jsx`, ligne ~30 :
```javascript
if (score >= 15 && score < 35) setPhase(PHASES.TRANSITION)
else if (score >= 35 && score < 80) setPhase(PHASES.CHAOS)
else if (score >= 80) setPhase(PHASES.NIGHTMARE)
```

### Ajouter des animations
Dans `App.css`, créer de nouvelles animations CSS :
```css
@keyframes monAnimation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

### Modifier les sons
Dans `sounds/SoundManager.js`, ajuster les fréquences et durées.

## 🔧 Technologies utilisées

- **React 18** avec Hooks (useState, useEffect, useRef)
- **Vite** pour le build ultra-rapide
- **CSS3** avec animations et gradients
- **Web Audio API** pour la génération de sons

## 📱 Compatibilité

- Chrome/Edge/Firefox/Safari (dernières versions)
- Mobile responsive
- Support tactile
- Fonctionne sans serveur (build statique)

## 🎉 Améliorations possibles

- Sauvegarde automatique du score
- Plus d'upgrades et mécaniques
- Mode multijoueur local
- Paramètres d'accessibilité avancés
- PWA (Progressive Web App)
- Machine d'états avec XState

## 📄 Licence

Libre d'utilisation pour projets personnels et éducatifs.
