# MonQuartier

Réseau social de quartier permettant aux habitants de communiquer, s'entraider et organiser des événements locaux.

## Stack technique

- React 18 + Vite
- React Router v6
- Zustand (state management)
- SCSS
- Supabase (Auth + Database)

## Installation

```bash
cd frontend
npm install
```

## Configuration

1. Créer un projet sur [Supabase](https://supabase.com)
2. Copier `.env.example` vers `.env` et renseigner les clés :

```bash
cp .env.example .env
```

## Lancement

```bash
npm run dev
```

## Structure du projet

```
MonQuartier/
├── frontend/          # Application React
│   ├── src/
│   │   ├── components/   # Composants réutilisables
│   │   ├── pages/        # Pages de l'application
│   │   ├── hooks/        # Custom hooks
│   │   ├── stores/       # Zustand stores
│   │   ├── lib/          # Utilitaires (supabase, etc.)
│   │   └── styles/       # Fichiers SCSS
│   └── ...
└── supabase/          # Configuration Supabase
    ├── migrations/    # Migrations SQL
    └── seeds/         # Données de test
```

## Auteurs

- [Votre nom]
