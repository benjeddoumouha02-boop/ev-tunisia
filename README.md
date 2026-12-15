# EV Tunisia

Application web de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie.

## Fonctionnalités

- Carte interactive de la Tunisie avec les bornes (Leaflet + OpenStreetMap)
- Liste des bornes sous forme de cartes
- Recherche par nom ou par ville
- Filtre par disponibilité (toutes, disponibles, occupées)
- Fiche détaillée de chaque borne (adresse, puissance, connecteur, prix, nombre de prises)
- Zoom automatique sur la borne sélectionnée
- Statistiques du réseau (total, disponibles, occupées, puissance moyenne, bornes par ville)

## Technologies

- React JS (Vite)
- react-leaflet / Leaflet
- JavaScript : `map()`, `filter()`, `reduce()`

## Structure du projet

```
src/
├── components/
│   ├── Carte.jsx
│   ├── Fiche.jsx
│   └── Statistiques.jsx
├── data/
│   └── bornes.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Utilisation de map(), filter() et reduce()

- `map()` : affichage dynamique de la liste des bornes et des marqueurs sur la carte
- `filter()` : recherche par nom/ville et filtre par disponibilité
- `reduce()` : calcul des statistiques (nombre de bornes disponibles, puissance moyenne, bornes par ville)

## Installation

```
git clone https://github.com/benjeddoumouha02-boop/ev-tunisia.git
cd ev-tunisia
npm install
npm run dev
```

L'application est accessible sur http://localhost:5173

## Auteur

Mouha