# Jàng — Plateforme de formation Sonatel

## Contexte du projet

Jàng (« apprendre » en wolof) est la plateforme interne de formation des collaborateurs de Sonatel. Elle permet de consulter le catalogue des sessions, de s'inscrire aux formations et de découvrir les formateurs disponibles. Cette première itération couvre uniquement la page d'accueil collaborateur.

## Identité visuelle Sonatel

### Palette de couleurs
- Navy (fond sombre, texte) : `#0E2A3B`
- Teal Sonatel (couleur primaire) : `#0F6E56`
- Teal clair (accents) : `#1D9E75`
- Orange Sonatel (CTA, marque) : `#E66C37`
- Crème (fonds clairs) : `#F4EFE6`
- Texte secondaire : `#5F5E5A`

### Tags par axe thématique
- Culture Data & IA : fond `#EEEDFE`, texte `#3C3489`
- Outils digitaux : fond `#E6F1FB`, texte `#0C447C`
- Compétences techniques : fond `#FAECE7`, texte `#712B13`

### Statuts de disponibilité formateurs
- Disponible : fond `#EAF3DE`, texte `#27500A`
- Bientôt disponible : fond `#E1F5EE`, texte `#085041`
- Occupé : fond `#FAEEDA`, texte `#633806`

## Stack technique imposée

- Next.js 14 (App Router)
- React 18
- TypeScript (mode strict)
- Tailwind CSS pour le styling
- Données mockées dans `/data/*.json` (pas de backend dans cette itération)
- Police : Inter (système)

## Architecture du code

```
app/
  layout.tsx          → layout global avec navbar
  page.tsx            → page d'accueil
components/
  Navbar.tsx          → barre de navigation Jàng
  Hero.tsx            → bandeau d'accueil personnalisé
  SessionCard.tsx     → carte d'une session
  TrainerRow.tsx      → ligne formateur dans l'annuaire
data/
  sessions.json       → liste des prochaines sessions
  trainers.json       → liste des formateurs et statuts
types/
  index.ts            → types TypeScript partagés
```

## Conventions de code

- Composants React en fonctions, pas en classes
- Props typées avec TypeScript interface
- Pas de `any` — typage strict obligatoire
- Tailwind pour le styling, pas de fichier CSS séparé sauf cas exceptionnel
- Noms de composants en PascalCase, fichiers en PascalCase également
- Données mockées importées directement (`import sessions from '@/data/sessions.json'`)
- Toutes les chaînes visibles par l'utilisateur sont en français

## Page d'accueil — spécifications fonctionnelles

La page contient 4 zones :

1. **Navbar** (en haut) : logo Jàng + sous-titre « by Sonatel », nav (Accueil, Catalogue, Formateurs, Mon parcours), avatar utilisateur connecté
2. **Hero** : salutation personnalisée (« Asalaa malékoum, [prénom] »), sous-titre, fond dégradé teal
3. **Section Sessions à venir** (gauche, 60% sur desktop) : 4 cartes de session avec date, axe thématique, titre, durée, format, places restantes, formateur, boutons « Détails » et « M'inscrire »
4. **Section Formateurs disponibles** (droite, 40% sur desktop) : annuaire de 5 formateurs avec avatar, nom, spécialité, statut

## Comportement responsive

- Desktop (≥768px) : layout 2 colonnes (sessions / formateurs)
- Mobile (<768px) : empilement vertical, navbar simplifiée avec tab bar en bas

## Données de test

Utiliser des prénoms et noms sénégalais (Aïssatou, Fatou, Cheikh, Ousmane, Mamadou, Diop, Ndiaye, Ba, Kane, Sow). L'utilisateur connecté par défaut est « Aïssatou Ba ».

## Hors périmètre (à ne PAS développer)

- Authentification (l'utilisateur est mocké)
- Backend / API
- Base de données
- Inscription réelle (les boutons font juste un `console.log`)
- Page de détail d'une session
- Mode sombre

## Commandes utiles

- `npm run dev` : lance le serveur de dev sur localhost:3000
- `npm run build` : build de production
- `npm run lint` : vérifier la qualité du code
