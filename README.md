<div align="center">

# 🎲 SoundBoard RPG

### *Donjon Vivant*

**Un tableau de sons immersif pour vos aventures de jeu de rôle sur table.**

Plongez vos joueurs dans l'ambiance avec des paysages sonores proceduels,
des effets instantanes et un timer de combat integre — le tout dans un ecrin dark fantasy.

---

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Synth-FF6B1A?style=for-the-badge&logo=audiomack&logoColor=white)
![License](https://img.shields.io/badge/Audio-CC0_/_CC--BY_4.0-green?style=for-the-badge)

</div>

---

## 📸 Captures d'ecran

> *A venir — lancez le projet en local pour decouvrir l'interface !*

<!-- Remplacez par de vraies captures d'ecran :
![Taverne](docs/screenshots/tavern.png)
![Donjon](docs/screenshots/dungeon.png)
-->

---

## ✨ Fonctionnalites

| | Fonctionnalite | Description |
|---|---|---|
| 🏰 | **8 salles thematiques** | Taverne, Donjon, Foret, Arene, Port, Forge, Temple et Crypte — chacune avec sa palette de couleurs et ses sons uniques |
| 🔊 | **Synthese audio proceduelle** | Les sons sont generes en temps reel via la **Web Audio API** (bruit blanc/rose/brun, oscillateurs, filtres) — aucun fichier audio lourd a charger |
| 🎛️ | **Volume individuel par son** | Ajustez chaque boucle sonore independamment au survol |
| 🎚️ | **Volume master** | Controle global du volume avec compteur de sons actifs |
| ⚡ | **Barre d'effets rapides** | 6 effets one-shot accessibles en permanence : Epee, Fleche, Explosion, Magie, Bouclier, Tonnerre |
| ⏱️ | **Timer de combat** | Sablier anime SVG avec presets (30s a 10min), gestion des rounds, pause/reprise |
| 🏷️ | **Badges par salle** | Indication visuelle du nombre de sons actifs dans chaque onglet |
| ⌨️ | **Raccourci Echap** | Arretez tous les sons instantanement avec la touche `Escape` |
| ♿ | **Accessibilite** | Roles ARIA, navigation clavier, support `prefers-reduced-motion` |
| 📱 | **Responsive** | Interface adaptee aux ecrans mobiles et tablettes |

---

## 🏗️ Stack technique

| Technologie | Role |
|---|---|
| [React 19](https://react.dev/) | Interface utilisateur composants |
| [TypeScript 5.9](https://www.typescriptlang.org/) | Typage statique |
| [Vite 8](https://vite.dev/) | Bundler & serveur de dev (HMR) |
| [Web Audio API](https://developer.mozilla.org/fr/docs/Web/API/Web_Audio_API) | Moteur de synthese sonore (oscillateurs, buffers de bruit, filtres biquad) |
| [Google Fonts](https://fonts.google.com/) | Typographies *Cinzel*, *Crimson Text*, *MedievalSharp* |
| [ESLint](https://eslint.org/) | Linting du code |

> **Zero dependance runtime externe** en dehors de React — tout l'audio est synthetise dans le navigateur.

---

## 🚀 Installation & Utilisation

### Prerequis

- [Node.js](https://nodejs.org/) >= 18
- npm (inclus avec Node.js)

### Demarrage rapide

```bash
# 1. Cloner le depot
git clone https://github.com/Tomi-Tom/SoundBoard-RPG.git
cd SoundBoard-RPG

# 2. Installer les dependances
npm install

# 3. Lancer le serveur de developpement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`.

### Autres commandes

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de developpement avec HMR |
| `npm run build` | Build de production (TypeScript + Vite) |
| `npm run preview` | Previsualisation du build |
| `npm run lint` | Analyse statique du code |

---

## 📂 Structure du projet

```
SoundBoard-RPG/
├── public/
│   ├── audio/               # Fichiers audio .mp3 organises par salle
│   │   ├── tavern/           #   🍺 Cheminee, barde, clients...
│   │   ├── dungeon/          #   🏛️ Gouttes, torches, chaines...
│   │   ├── forest/           #   🌲 Vent, oiseaux, ruisseau...
│   │   ├── arena/            #   ⚔️ Foule, epees, braseros...
│   │   ├── port/             #   🌊 Vagues, mouettes, corne de brume...
│   │   ├── forge/            #   🔥 Fournaise, enclume, soufflet...
│   │   ├── temple/           #   ✨ Choeur, carillons, gong...
│   │   ├── crypt/            #   💀 Murmures, chaines, ombre...
│   │   ├── fx/               #   ⚡ Effets one-shot globaux
│   │   └── LICENSES.md       #   Licences des fichiers audio
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── audio/
│   │   └── engine.ts         # Moteur audio (AudioContext, GainNode, bruits)
│   ├── components/
│   │   ├── CombatTimer.tsx   # Timer de combat avec sablier SVG
│   │   ├── EffectsBar.tsx    # Barre d'effets rapides (fixed bottom)
│   │   ├── MasterControls.tsx# Volume master + stop all + timer
│   │   ├── RoomTabs.tsx      # Onglets de navigation entre salles
│   │   └── SoundButton.tsx   # Bouton son individuel (loop/oneshot)
│   ├── data/
│   │   ├── rooms.ts          # Definitions des 8 salles et leurs objets
│   │   └── sounds.ts         # Definitions des sons et fonctions de synthese
│   ├── hooks/
│   │   └── useAudioEngine.ts # Hook React pour le controle audio
│   ├── App.tsx               # Composant principal
│   ├── App.css               # Styles de l'application (dark fantasy)
│   ├── index.css             # Theme global (variables, textures pierre)
│   ├── main.tsx              # Point d'entree
│   └── types.ts              # Types TypeScript
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── eslint.config.js
```

---

## 🎵 Les salles

| Salle | Icone | Sons disponibles |
|---|---|---|
| **Taverne** | 🍺 | Cheminee, Barde, Clients, Comptoir, Porte |
| **Donjon** | 🏛️ | Gouttes, Murs, Torches, Chaines, Rat |
| **Foret** | 🌲 | Arbres, Oiseaux, Ruisseau, Feu de camp, Branche, Loup |
| **Arene** | ⚔️ | Foule, Musique epique, Braseros, Epee, Bouclier, Fleche |
| **Port** | 🌊 | Vagues, Mat, Mouettes, Cloche, Corne de brume |
| **Forge** | 🔥 | Fournaise, Soufflet, Enclume, Trempe, Metal |
| **Temple** | ✨ | Choeur, Voute, Carillons, Cloche, Autel, Gong |
| **Crypte** | 💀 | Murmures, Vent glacial, Chaines, Sarcophage, Plancher, Ombre |

---

## 🎨 Design

L'interface adopte un theme **dark fantasy** soigne :

- **Fond pierre** avec textures CSS (gradients, motifs de jointures)
- **Couleur or / laiton** pour les accents et les sliders
- **Typographies medievales** : *Cinzel* pour les titres, *Crimson Text* pour le corps
- **Vignettage** peripherique pour une atmosphere de donjon
- **Scrollbar personnalisee** en laiton orne
- **Animations subtiles** : pulsation des sons actifs, shimmer de chargement

---

## 📜 Licences audio

Tous les fichiers audio proviennent de bibliotheques open-source et libres de droits. La majorite est sous licence **CC0 (domaine public)**, avec quelques assets sous **CC-BY 4.0**.

Le detail complet est disponible dans [`public/audio/LICENSES.md`](public/audio/LICENSES.md).

Sources principales : [OpenGameArt.org](https://opengameart.org/), [Kenney](https://kenney.nl/), [Freesound](https://freesound.org/).

---

## 👤 Auteur

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Tomi-Tom">
        <img src="https://github.com/Tomi-Tom.png" width="100px;" alt="Tomi-Tom"/><br />
        <sub><b>Tomi-Tom</b></sub>
      </a>
    </td>
  </tr>
</table>

---

## 📄 Licence

Les fichiers audio sont distribues sous leurs licences respectives (CC0 / CC-BY 4.0).
Le code source de ce projet est mis a disposition librement — consultez le depot pour plus de details.

---

<div align="center">

*Forgé avec ⚔️ et 🎲 pour les maîtres du donjon partout dans le monde.*

</div>
