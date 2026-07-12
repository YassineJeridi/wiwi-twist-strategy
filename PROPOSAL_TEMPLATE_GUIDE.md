# Guide de Structure — Proposition Client (Redix Digital Solutions)

Ce document décrit l'architecture de ce projet (React + Vite) utilisé comme **template réutilisable** pour créer des propositions de stratégie digitale interactives pour de nouveaux clients. Il liste ce que chaque page doit contenir, et le workflow pour dupliquer ce projet vers un nouveau client.

Référence vivante : ce site est l'exemple concret pour le client **Tout Est Casa**. Utiliser sa structure comme base, pas son contenu.

---

## 1. Stack technique

| Élément | Choix |
|---|---|
| Framework | React 18 + Vite 5 |
| Routing | `react-router-dom` v6 (routes client-side, une page par section) |
| Style | CSS Modules par composant/page + variables CSS globales (thème clair/sombre) |
| Data | Fichiers JS/JSON statiques dans `src/data/` (pas de backend/API) |
| Déploiement | `gh-pages` → GitHub Pages (`npm run deploy`) |

Aucune base de données, aucun CMS : tout le contenu de la proposition est codé en dur dans `src/data/`. C'est volontaire — chaque proposition est un livrable ponctuel par client, pas une application qui évolue en continu.

---

## 2. Arborescence du projet

```
<nom-client>-proposal/
├── index.html
├── vite.config.js          ← base path GitHub Pages (à changer par client)
├── package.json             ← name + homepage (à changer par client)
├── public/
│   └── favicon.svg / favicon.jpg
└── src/
    ├── main.jsx              ← point d'entrée, monte <App/>
    ├── App.jsx                ← déclare les routes (une par page)
    ├── hooks/
    │   └── useTheme.jsx        ← toggle thème clair/sombre (persisté en localStorage)
    ├── styles/
    │   └── globals.css         ← variables de marque (couleurs, ombres, radius, fonts)
    ├── data/
    │   ├── strategy.js          ← TOUT le contenu texte/chiffres de la proposition
    │   └── ads.json             ← export brut des campagnes publicitaires passées du client
    ├── components/
    │   ├── Layout/
    │   │   └── Layout.jsx        ← nav desktop (top) + nav mobile (bottom) + footer
    │   └── UI/                   ← composants réutilisables : Card, Badge, SectionHeader, StatCard
    ├── assets/
    │   ├── <logo-client>.jpg
    │   ├── images/                ← exemples de carrousels/posts (preuve de style de création)
    │   └── videos/                ← exemples de Reels/TikToks (preuve de style de création)
    └── pages/
        ├── HomePage.jsx            ← accueil / résumé exécutif
        ├── AnalysePage.jsx         ← diagnostic (SWOT, concurrence, cible, persona)
        ├── StrategyPage.jsx        ← plan d'action détaillé (contenu, social, SEO, ads, conversion, reporting)
        ├── TimelinePage.jsx        ← calendrier d'exécution + budget sponsoring
        ├── AdsPage.jsx             ← audit des publicités passées (si client a un historique Ads)
        └── PricingPage.jsx         ← tarification + contact
```

Chaque page a son fichier `.module.css` jumeau (`HomePage.module.css`, etc.) pour les styles scoppés.

---

## 3. Contenu de chaque page — ce qu'elle DOIT contenir

### 3.1 `HomePage` — Accueil
Sert de résumé exécutif ; c'est la première impression du client.
- **Hero** : titre (nom du client), sous-titre en une phrase = promesse de la proposition, badges agence + date, 2 CTA (vers Stratégie et Tarification).
- **Stats clés** (`keyStats`) : 3-4 chiffres de départ qui justifient l'intervention (abonnés, panier moyen, trafic web, etc.) — donne le "avant" pour mesurer l'"après".
- **Objectifs commerciaux** (`businessGoals`) : liste courte-terme (3 mois) / long-terme (1-2 ans). Ce sont des objectifs *business*, pas marketing (ventes, notoriété, positionnement — pas "plus de likes").
- **Projets parallèles** (`parallelProjects`, optionnel) : chantiers hors marketing pur qui conditionnent le succès (branding, refonte site web, tracking). À inclure seulement si l'agence propose plus que du community management.
- **Positionnement / UVP** (`positioning`) : tagline, description de marque, proposition de valeur unique, ton de marque, ligne éditoriale (sujets à éviter).

### 3.2 `AnalysePage` — Analyse & Diagnostic
Démontre que l'agence comprend le marché du client avant de proposer une solution.
- **SWOT** (`swot`) : Forces / Faiblesses / Opportunités / Menaces, 2-4 points chacun, spécifiques au client (pas génériques).
- **Analyse concurrentielle** (`competitors` + différenciation) : liste des concurrents directs identifiés + 2-3 axes de différenciation propres au client (qualité, prix, variété, service...).
- **Audience cible** (`targetAudience`) : démographie + comportement + centres d'intérêt.
- **Buyer persona** (`persona`) : un profil type nommé, avec âge, localisation, plateformes utilisées, description, comportement d'achat. Un seul persona principal suffit pour une petite/moyenne structure.

### 3.3 `StrategyPage` — Stratégie détaillée
La page la plus longue — le cœur du plan d'action. Sections dans cet ordre :
1. **Objectifs marketing** (`marketingGoals`) : 2-3 objectifs qui traduisent les objectifs business en actions marketing (ex. "transformer l'audience en communauté", "convertir abonnés → visiteurs → acheteurs").
2. **Stratégie de contenu** (`contentTypes`) : tableau Type de contenu → Objectif. Types courants : Carrousel, Post Image, Reel/TikTok, Motion Reel, Stories. Chaque ligne doit avoir un objectif concret, pas juste "engagement".
3. **Exemples de création** (vidéos + images) : preuves visuelles du style de production (portfolio). Chargés dynamiquement via `import.meta.glob` depuis `assets/videos/` et `assets/images/` — il suffit de déposer les fichiers, aucune modification de code nécessaire.
4. **Stratégie réseaux sociaux** : par plateforme (Instagram, Facebook, TikTok) — handle, action/fréquence. Inclure toute recommandation critique (ex. récupérer un ancien compte TikTok existant) comme encart d'alerte.
5. **SEO/SMO** (`seoActions`) : optimisation des profils et publications (bio, mots-clés, hashtags).
6. **Publicité payante** (`adsPoints`) : principes de la nouvelle approche Ads (ex. abandon du bouton "Booster", objectifs de conversion).
7. **Cycle client** (`conversionStrategy`) : 3 phases Acquisition / Conversion / Rétention, avec le détail concret pour chaque.
8. **Reporting mensuel** (`reportingCards`) : ce que le client recevra chaque mois — généralement 2 rapports distincts (organique + payant), avec la liste des métriques suivies.
9. **Séance shooting produit** (optionnel) : si l'agence offre un service de shooting photo/vidéo, détailler les conditions (nombre de produits, logistique d'envoi).

### 3.4 `TimelinePage` — Calendrier & Budget
- **Calendrier d'exécution** (`timeline`) : planning jour par jour sur un cycle (souvent 4 semaines), avec colonnes Semaine / Jour / Type de contenu / Plateformes / Heure / Objectif. Légende couleur pour distinguer les groupes de semaines.
- **Répartition du sponsoring** (`sponsoring`) : budget par type de campagne (ex. Social Media vs Retargeting), répartition (hebdo/quotidien), jour de lancement, + total mensuel.

### 3.5 `AdsPage` — Audit publicitaire (optionnel, si historique disponible)
À inclure uniquement si le client a déjà un historique de campagnes Meta/Facebook exportable.
- **Stats globales** calculées automatiquement depuis `ads.json` (nb de campagnes, % boostées, dépense totale).
- **Diagnostic** (`adsDiagnosis`) vs **Approche proposée** (`adsApproach`) en deux colonnes — ce qui n'a pas marché avant / ce que l'agence va changer.
- **Tableau historique complet** filtrable (par type de résultat : likes, messages, autre) avec totaux en pied de tableau.
- Format attendu de `ads.json` : tableau d'objets `{ Ad_Type, Details, Title, Caption_Snippet, Status, Views, Viewers, Results, Amount_Spent }` — correspond à un export manuel du gestionnaire de publicités Meta.

### 3.6 `PricingPage` — Tarification & Contact
- **Frais d'agence** (`agencyFees`) : tableau Prestation / Détails / Prix mensuel. Une ligne peut être marquée `free: true` (ex. séance shooting offerte) → affiche "Offert" au lieu d'un prix.
- **Dépenses externes** (`externalSpend`) : budgets versés directement aux plateformes (Meta Ads), séparés des frais d'agence. Préciser si le client peut aussi payer directement (carte/PayPal) pour éviter la facturation agence sur cette partie.
- **Récapitulatif** (`pricingSummary`) : total agence + total externe + grand total, éventuelles remises de lancement (`discounts`, ex. -15% premier mois).
- **Contact** : bloc final avec email, téléphone, WhatsApp, site web — toujours en dernière section de la proposition (call-to-action final).

---

## 4. Modèle de données — `src/data/strategy.js`

C'est le fichier central à remplir pour un nouveau client. Il exporte des constantes nommées consommées directement par les pages. Structure exacte (nom d'export → forme) :

| Export | Forme | Utilisé par |
|---|---|---|
| `businessGoals` | `{ shortTerm: string[], longTerm: string[] }` | HomePage |
| `keyStats` | `{ value, label }[]` | HomePage |
| `parallelProjects` | `{ title, description }[]` | HomePage |
| `positioning` | `{ tagline, description, uvp, brandTone, restriction }` | HomePage |
| `swot` | `{ category, emoji, color, items: string[] }[]` (color ∈ success/warning/accent/danger) | AnalysePage |
| `competitors` | `string[]` | AnalysePage |
| `targetAudience` | `{ demographics, behavior, interests: string[] }` | AnalysePage |
| `persona` | `{ name, age, location, platforms: string[], description, behavior: string[] }` | AnalysePage |
| `marketingGoals` | `string[]` | StrategyPage |
| `contentTypes` | `{ type, objective }[]` | StrategyPage |
| `seoActions` | `string[]` | StrategyPage |
| `conversionStrategy` | `{ phase, detail }[]` | StrategyPage |
| `timeline` | `{ weeks, day, type, platforms: string[], time, objective }[]` | TimelinePage |
| `sponsoring` | `{ type, budget, repartition, launch }[]` | TimelinePage |
| `adsDiagnosis` / `adsApproach` | `{ title, description }[]` | AdsPage |
| `agencyFees` | `{ service, details, price, free? }[]` | PricingPage |
| `externalSpend` | `{ category, details, amount }[]` | PricingPage |
| `pricingSummary` | `{ agencyTotal, externalTotal, grandTotal, discounts: { month, discount }[] }` | PricingPage |

Certaines listes fixes (points de stratégie ads, points sociaux, cartes de reporting) sont codées directement dans `StrategyPage.jsx` plutôt que dans `strategy.js` — à personnaliser directement dans le JSX pour un nouveau client.

---

## 5. Système de design (`src/styles/globals.css`)

Variables CSS à remplacer en premier pour adapter le thème à l'identité du nouveau client :
- `--color-primary`, `--color-primary-light/dark/darker` : couleur de marque principale.
- `--color-accent`, `--color-accent-dark` : couleur secondaire (CTA, highlights).
- `--color-bg`, `--color-surface*`, `--color-border*`, `--color-text*` : déclinés en version claire (`:root`) et sombre (`[data-theme='dark']`) — garder les deux synchronisées.
- `--font-sans` : police de marque si différente d'Inter.
- `--radius-*`, `--shadow-*`, `--container-max` : rarement à changer, propres au style "carte" du template.

Composants UI réutilisables (`src/components/UI/`) : `Card`, `Badge` (couleurs sémantiques : success/warning/danger/accent/ig/fb/tiktok/...), `SectionHeader` (tag + titre + sous-titre, en tête de chaque section), `StatCard`. Ne pas dupliquer ces composants par page — les réutiliser.

---

## 6. Workflow — créer une proposition pour un nouveau client

1. **Dupliquer** ce dossier projet vers `<client>-proposal/`.
2. **Renommer** dans `package.json` : `name`, `homepage` (URL GitHub Pages du nouveau repo) ; dans `vite.config.js` : `base: '/<NomDuRepo>/'`.
3. **Remplacer les assets** : logo (`src/assets/`), favicon (`public/`), exemples vidéos/images dans `src/assets/videos/` et `src/assets/images/` (portfolio de créations pour CE client si disponible, sinon garder des exemples génériques de l'agence).
4. **Réécrire `src/data/strategy.js`** intégralement en suivant le tableau de la section 4 — c'est l'étape qui contient 90% du travail de personnalisation.
5. **Remplacer `src/data/ads.json`** par l'export réel des campagnes du client (ou supprimer la route `/publicites` et le lien nav dans `Layout.jsx` si le client n'a pas d'historique Ads).
6. **Ajuster les listes codées en dur dans `StrategyPage.jsx`** : `reportingCards`, `adsPoints`, `socialPoints` (handles réseaux sociaux du client).
7. **Adapter le thème** dans `globals.css` aux couleurs de marque du client.
8. **Mettre à jour le footer** (`Layout.jsx`) et le bloc contact (`PricingPage.jsx`) avec les coordonnées à afficher.
9. Vérifier chaque page avec `npm run dev`, puis `npm run build && npm run deploy`.

---

## 7. Fichiers à ignorer / historiques (ne pas copier vers un nouveau client)

- `DRAFT/` : versions de travail markdown de la proposition Tout Est Casa (brouillons texte avant intégration en React) — spécifique à ce client.
- `Proposition de Stratégie Digitale.md`, `website-content.md`, `ads.json` (racine), `project-architecture.md` (racine) : documents de travail / contenu source propres à Tout Est Casa.
- `dist/` : build généré, jamais à versionner ni copier manuellement.

Ce fichier (`PROPOSAL_TEMPLATE_GUIDE.md`) est le seul document à conserver tel quel dans le template de base.
