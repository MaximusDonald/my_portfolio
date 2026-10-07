# Portfolio — CHOGOU Donald · ElFuegoX

> Développeur Full-Stack · Étudiant en Intelligence Artificielle à l'IFRI (UAC, Bénin)

🔗 **Live :** [elfuegox.github.io/portfolio](https://maximusdonald.github.io/portfolio)

---

## ✨ Stack technique

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique |
| Style | Tailwind CSS compilé + CSS custom |
| Typographies | Clash Display · Fraunces · Plus Jakarta Sans · JetBrains Mono |
| Animations | Lenis smooth scroll · IntersectionObserver · CSS transitions |
| Interactivité | Vanilla JS — dark/light mode, timeline laser, modales, scroll spy |
| Déploiement | GitHub Pages (100% statique) |

---

## 🗂️ Structure

```
portfolio/
├── index.html                        # Site complet (tout inline)
├── package.json                       # Script de compilation Tailwind
├── package-lock.json                  # Versions verrouillées
├── tailwind.config.js                 # Configuration Tailwind
├── css/
│   ├── tailwind-input.css             # Entrée Tailwind
│   └── tailwind.css                   # CSS compilé pour la production
├── logo_cd.png                       # Logo dark mode
├── logo_cd_light.png                 # Logo light mode
├── moiIndaba.jpeg                    # Photo de profil
├── CV_Donald_Chogou_en.pdf   # CV — English version
├── CV_Donald_Chogou.pdf   # CV — Version française
├── img/
│   ├── xonet.jpg
│   ├── voicenote.jpg
│   ├── dm_arena.jpg
│   └── lex_copilot.jpg
└── README.md
```

---

## 🚀 Déploiement sur GitHub Pages

1. Installer les dépendances : `npm install`
2. Compiler le CSS : `npm run build:css`
3. Settings → Pages → Source : `main` branch, root `/`
4. Live sur `https://maximusdonald.github.io/portfolio` en 2 minutes ✅

---

## 🌟 Fonctionnalités

- **Dark / Light mode** avec bascule dynamique du logo (orange braise ↔ bleu azur)
- **Sidebar fixe** avec navigation ancres, scroll spy actif, popover CV bilingue
- **Timeline laser** : la lumière progresse avec le scroll et allume les points au passage
- **Modal CV** : visionneuse PDF intégrée + téléchargement EN et FR
- **Lightbox photo** : agrandissement de la photo de profil
- **Reveal animations** : apparitions soyeuses à l'entrée dans le viewport
- **Responsive** : header mobile + drawer navigation
- **SEO** : balises Open Graph pour un aperçu soigné sur LinkedIn, WhatsApp, Discord
