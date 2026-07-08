# MyWorld Products — Catalogue Vitrine 3D

Site vitrine 3D premium et multilingue (FR / EN / العربية) pour **MyWorld Products**, la division bien‑être d'**OmarSoft · Jlidi Network Solutions**. Construit en **React + Vite + TypeScript**, avec un Hero 3D en **React Three Fiber**, des micro‑interactions **Framer Motion**, et une internationalisation complète via **react‑i18next** (RTL natif pour l'arabe).

> Aucun prix n'est affiché nulle part sur le site, conformément au cahier des charges.

---

## 🔗 Écosystème OmarSoft

Ce site est conçu pour vivre **à côté** de vos autres projets, pas à leur place :

| Site | Rôle | Lien |
|---|---|---|
| **BestOmar (landing page)** | Vitrine générale OmarSoft / BestOmar | https://solutionsnetjlidi-dotcom.github.io/omarstore/ |
| **MyWorld Products (ce projet)** | Catalogue 3D des produits bien‑être | à déployer sur `myworld-showcase` |
| **MyLifestyle Network** | Back‑office / commandes réelles | https://mylifestylenet.com |

Le header, le footer et la page « À propos » du présent site pointent déjà vers `solutionsnetjlidi-dotcom.github.io/omarstore/` (bouton *Boutique Bien‑être*). Pour boucler la boucle, ajoutez sur **BestOmar** un bouton ou une carte "Découvrir le catalogue 3D" qui pointe vers l'URL de ce site une fois déployé (voir plus bas).

---

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Le site est servi sur `http://localhost:5173`.

### Build de production

```bash
npm run build
npm run preview   # pour vérifier le build localement
```

### Déploiement sur GitHub Pages

Deux méthodes, au choix :

**A. En une commande (package `gh-pages`)**

```bash
npm run deploy
```

Cela build le projet puis pousse `dist/` sur la branche `gh-pages` du dépôt. Activez ensuite GitHub Pages sur cette branche dans *Settings → Pages*.

**B. Automatique via GitHub Actions (recommandé)**

Un workflow est déjà fourni dans `.github/workflows/deploy.yml` : à chaque `push` sur `main`, le site est buildé et déployé automatiquement sur GitHub Pages (Settings → Pages → Source: **GitHub Actions**).

### ⚠️ Nom du dépôt et `base` Vite

Le fichier `vite.config.ts` définit :

```ts
base: '/myworld-showcase/'
```

Cette valeur **doit correspondre exactement au nom de votre dépôt GitHub**. Si vous nommez votre dépôt différemment, mettez à jour cette ligne (et les URLs dans `public/sitemap.xml` / `public/robots.txt`) avant de déployer.

Le routage utilise `HashRouter` (URLs du type `/#/products/oro-stem-serum`) : c'est volontaire, cela évite tout problème de 404 sur GitHub Pages lors d'un rafraîchissement de page profonde, sans configuration serveur supplémentaire.

### Déploiement alternatif (Vercel / Netlify)

Le projet est 100 % statique et compatible tel quel :
- **Vercel** : "Import project" → Framework preset *Vite* → build `npm run build` → output `dist`.
- **Netlify** : build command `npm run build`, publish directory `dist`.

Dans ces deux cas, vous pouvez remettre `base: '/'` dans `vite.config.ts` puisque le site sera servi à la racine du domaine.

---

## 🎨 Design tokens

| Rôle | Valeur |
|---|---|
| Fond clair | `#F7F7F5` (pearl) |
| Fond sombre | `#0B0F1A` (ink) / `#05070C` (void, hero) |
| Or signature | `#C9A24B` (repris du logo OmarSoft) |
| Sarcelle signature | `#1F7A6C` (repris du logo OmarSoft) |
| Bleu marine | `#1B3A6B` |
| Police display | *Cormorant Garamond* (italique) / *Aref Ruqaa* en arabe |
| Police texte | *Manrope* / *IBM Plex Sans Arabic* en arabe |
| Police mono | *Space Mono* (labels, SKU, eyebrows) |

Le mode sombre est géré via la classe `dark` sur `<html>` (Tailwind `darkMode: 'class'`), persistée en `localStorage`.

**Élément signature** : dans le Hero, une bouteille de sérum doré stylisée (clin d'œil au produit phare ORO STEM) flotte au centre, orbité par trois « satellites » représentant les trois autres univers du catalogue (cheveux, bien‑être, parfum) et une nappe de particules dorées.

---

## 🖼️ Remplacer les visuels produits par de vraies photos

Le PDF fourni ne contenait que des captures d'écran de page entière (pas d'images produit isolées et exploitables). En attendant vos vraies photos, chaque produit affiche un visuel généré (dégradé signature + initiales de la gamme), voir `src/utils/placeholderImage.ts`.

Pour brancher de vraies photos :

1. Déposez vos fichiers dans `src/assets/products/<product-id>.jpg` (l'`id` de chaque produit est visible dans `src/data/products.json`, ex. `oro-stem-serum.jpg`).
2. Dans `src/components/ProductCard.tsx` et `src/pages/ProductDetail.tsx`, remplacez l'appel à `getProductVisual(product)` par un import statique ou un chemin `/src/assets/products/${product.id}.jpg`.
3. Pensez à fournir plusieurs angles par produit si vous voulez une vraie galerie (actuellement, 3 vignettes générées simulent une mini‑galerie sur la fiche produit).

---

## 📦 Données produits

Toutes les données catalogue (39 références du PDF, dédupliquées en **19 produits uniques** + variantes régionales) vivent dans **un seul fichier JSON** :

```
src/data/products.json
```

Chaque produit contient : `id`, `sku`, `line`, `category`, `popular`, `kit` (optionnel), `regions` (`international` / `iraq` / `egypt`), et les champs `name` / `tagline` / `description` en **fr / en / ar**. Pour ajouter un produit, dupliquez un bloc existant — aucune autre modification de code n'est nécessaire, les pages Produits / Catégories / Détail se mettent à jour automatiquement.

Les catégories (`skincare`, `haircare`, `wellness`, `fragrance`) sont définies dans le même fichier ; leurs libellés/traductions vivent dans `src/locales/*/translation.json`.

---

## 🌍 Internationalisation

- `react-i18next` + détection automatique de la langue du navigateur (persistée en `localStorage`).
- Traductions UI : `src/locales/{fr,en,ar}/translation.json`.
- Contenu produit multilingue directement dans `products.json` (champs `fr` / `en` / `ar`).
- Le RTL est appliqué automatiquement (`<html dir="rtl">`) quand la langue arabe est active — polices, alignement, icônes (chevrons, flèches) s'inversent en conséquence.

---

## 🧱 Structure du projet

```
src/
├── assets/            (à créer — vos futures photos produits)
├── components/        Header, Footer, ProductCard, SearchBar, Lightbox, SEO…
├── data/               products.json — catalogue complet (source unique de vérité)
├── hooks/              useTheme, useScrollProgress
├── locales/            fr / en / ar — traductions UI
├── pages/               Home, Products, ProductDetail, Categories, About, Contact
├── sections/           Hero, CompanyIntro, CategoriesSection, PopularProducts, CTA
├── styles/              globals.css (Tailwind + design system)
├── three/                Hero3D.tsx — scène React Three Fiber
├── utils/               placeholderImage.ts
├── App.tsx
├── i18n.ts
└── main.tsx
```

---

## ✅ Fonctionnalités livrées

- Recherche instantanée + filtre par catégorie + pagination (page Produits)
- Galerie avec Lightbox (clavier : Échap / ← / →)
- Lazy loading des images, animations au scroll (Framer Motion, respecte `prefers-reduced-motion`)
- Bouton retour en haut + barre de progression de scroll
- Mode sombre avec persistance
- Responsive complet (mobile → desktop), navigation mobile animée
- SEO : balises meta, Open Graph, `robots.txt`, `sitemap.xml`, JSON‑LD `Product` sur chaque fiche
- Accessibilité : focus visible, `aria-label` sur tous les boutons icône, contrastes AA, navigation clavier
- Formulaires de contact / demande de devis (ouverture `mailto:` pré‑rempli — aucun backend requis)
- Bouton WhatsApp flottant + liens WhatsApp contextuels par produit

## 🔧 Prochaines étapes suggérées

- Remplacer `contact@omarsoft.tn` par votre adresse réelle si différente (recherchez ce texte dans `src/pages/Contact.tsx` et `src/pages/ProductDetail.tsx`).
- Vérifier/ajuster le numéro WhatsApp `21624221225` dans `src/components/WhatsAppButton.tsx`, `src/sections/CTASection.tsx`, `src/pages/ProductDetail.tsx`.
- Brancher un vrai service d'envoi de formulaire (Formspree, EmailJS, etc.) si vous préférez éviter les liens `mailto:`.
- Ajouter vos vraies photos produits (voir section dédiée ci‑dessus).

---

*Une expérience digitale par OmarSoft · Jlidi Network Solutions — Djerba, Tunisie.*
