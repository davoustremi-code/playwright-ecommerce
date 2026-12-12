# Couverture de tests – TechHub (shop.missionplaywright.fr)

Liste de couverture fonctionnelle du site, organisée par page / composant (POM).
Cocher `[x]` quand le scénario est automatisé. Noter les anomalies dans la section dédiée.

**Priorités :**
- **P1** : panier, connexion, commande (parcours critiques)
- **P2** : catalogue (tri, filtres)
- **P3** : contenus statiques, liens du footer

---

## Header – `HeaderComponent` (P2)

- [x] ✅  Le logo renvoie à l'accueil
- [x] ✅  Les liens Accueil, Produits, À propos et Contact mènent aux bonnes pages
- [x] ⚠️  L'icône de recherche fonctionne (anomalie, voir tableau)
- [x] ✅  L'icône panier affiche un compteur mis à jour après un ajout
- [x] ✅  L'icône compte mène à la page de connexion (`/auth`)
- [x] ✅  Le menu burger fonctionne en affichage mobile

## Accueil – `/` (P3)

- [ ] « Découvrir les produits » mène au catalogue (`/products`)
- [ ] « En savoir plus » mène à la page À propos (`/about`)
- [ ] Les 4 catégories mènent au catalogue filtré (`?category=accessories`, `smart-home`, `gaming`, `office`)
- [ ] Les produits phares s'affichent : nom, prix, prix barré, badge promo
- [ ] Le clic sur un produit phare ouvre sa fiche
- [ ] « Voir tout » et « Voir le catalogue » mènent au catalogue

## Catalogue – `/products` (P2)

- [x] ✅  Les 12 produits s'affichent avec un compteur cohérent
- [x] ✅  Tri « Nouveautés »
- [x] ✅  Tri « Popularité »
- [x] ✅  Tri « Prix croissant »
- [x] ✅  Tri « Prix décroissant »
- [x] ✅  Filtre par catégorie (Toutes, Accessoires, Maison Connectée, Gaming, Bureau) avec mise à jour du compteur
- [x] ✅  Filtre par prix (Tous les prix, Moins de 100 €, 100 € - 200 €, Plus de 200 €) avec mise à jour du compteur
- [x] ✅  Combinaison filtre catégorie + filtre prix
- [x] ✅  Ajout rapide au panier depuis une carte produit
- [x] ✅  Produit en rupture de stock (Casque VR Gaming) : badge affiché, ajout impossible
- [x] ✅  Le clic sur une carte ouvre la fiche produit
- [x] ✅  Bascule entre la vue grille et la vue liste

## Fiche produit – `/product/:id` (P1)

- [x] ✅  Affichage des infos : nom, catégorie, note, prix, prix barré, description, caractéristiques, stock
- [x] ✅  « Ajouter au panier » met à jour le compteur du header
- [x] ⚠️  Bouton favori (anomalie, voir tableau)
- [x] ⚠️  Bouton partage (anomalie, voir tableau)
- [x] ✅  Les produits similaires sont de la même catégorie
- [x] ✅  « Retour au catalogue » fonctionne
- [x] ✅  Fiche d'un produit en rupture de stock (Casque VR Gaming, produit 12)
- [x] ✅  Comportement avec un ID inexistant (ex. `/product/999`)

## Panier – `/cart` (P1)

- [x] ✅  Chaque ligne affiche nom, prix unitaire, quantité et sous-total
- [x] ✅  Le bouton + augmente la quantité et recalcule les montants
- [x] ✅  Le bouton − diminue la quantité et recalcule les montants (à 1, le produit est retiré du panier)
- [x] ✅  Suppression d'une ligne (icône corbeille)
- [x] ✅  « Vider le panier » affiche l'état panier vide
- [x] ✅  Le récapitulatif affiche sous-total, livraison et total TTC
- [x] ✅  « Passer au paiement » sans être connecté affiche « Connexion requise »
- [x] ✅  « Continuer mes achats » renvoie vers le catalogue
- [x] ⚠️  Le panier est conservé après un rechargement de la page (anomalie, voir tableau)

## Connexion / Inscription – `/auth` (P1)

- [x] ✅  Bascule entre les onglets Connexion et Inscription
- [x] ✅  Connexion avec identifiants valides
- [x] ✅  Connexion avec mauvais mot de passe
- [x] ✅  Connexion avec champs vides
- [x] ✅  Connexion avec format d'email invalide
- [x] ✅  Inscription valide (nom complet, email, mot de passe, confirmation)
- [x] ✅  Inscription avec mots de passe différents
- [x] ✅  Inscription avec un email déjà utilisé
- [x] ✅  Inscription avec champs obligatoires vides
- [x] ✅  Lien « Mot de passe oublié ? »

## Commande – `/checkout` (P1)

- [x] ✅  Utilisateur non connecté : écran « Connexion requise », bouton « Se connecter » et « Retour au panier »
- [x] ✅  Utilisateur connecté : parcours d'achat complet jusqu'à la confirmation (smoke test)

## Contact – `/contact` (P2)

- [ ] Envoi du formulaire avec des données valides (nom, email, sujet, message)
- [ ] Contrôle des champs obligatoires
- [ ] Contrôle du format de l'email
- [ ] FAQ en accordéon : ouverture / fermeture des 4 questions
- [ ] Affichage des coordonnées (email, téléphone, adresse, horaires)

## Footer – `FooterComponent` (P3)

- [ ] Liens catégories (Accessoires, Maison Connectée, Gaming, Bureau) vers le catalogue filtré
- [ ] Lien À propos vers `/about`
- [ ] Lien Contact vers `/contact`
- [ ] Lien FAQ vers `/contact#faq`
- [ ] Lien email `mailto:contact@techhub.fr`
- [ ] Lien téléphone `tel:+33123456789`
- [ ] Liens Carrières, Presse, Blog, Livraison, Retours, CGV, Confidentialité, Cookies, Mentions légales : renvoient au minimum vers l'accueil (`/`)
- [ ] Liens réseaux sociaux (Facebook, Twitter, Instagram, LinkedIn) : pour l'instant en `#`, ils ne mènent nulle part

## Hors périmètre

- Seuil de livraison gratuite (dès 50 €) : tous les produits coûtent plus de 50 €, le cas en dessous du seuil n'est pas atteignable

---

## Anomalies constatées

| Page | Description | Date |
|------|-------------|------|
| Panier | Le panier se vide après un rechargement de la page (F5), même en étant connecté | 02/12/2026 |
| Fiche produit | Le bouton favori ne fait rien : pas de changement sur le cœur, pas de message | 02/12/2026 |
| Fiche produit | Le bouton partage ne fait rien : pas de message, rien de copié | 02/12/2026 |
| Header | Le bouton de recherche du header ne fait rien : aucun champ de recherche ne s'affiche | 12/12/2026 |
