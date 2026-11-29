# Aya Eno — Les Terres des Origines

Aya Eno est un RPG 3D d'aventure à la troisième personne, inspiré de plusieurs cultures, paysages et imaginaires du Gabon.

## Direction du projet

- Univers original inspiré de plusieurs cultures gabonaises, sans réduire le patrimoine à une seule tradition.
- Direction visuelle réaliste et cinématographique.
- Exploration de forêts équatoriales, villages, rivières, sanctuaires et territoires mystérieux.
- Créatures, quêtes, pouvoirs et récits conçus comme des éléments fictionnels respectueux des traditions vivantes.
- Cible navigateur desktop et Android.

## Stack technique

- React 19 + Vite
- Three.js
- React Three Fiber
- React Three Drei

## Démarrage

```bash
npm install
npm run dev
```

## Commandes du prototype

- **Z / Q / S / D** ou **W / A / S / D** : déplacement.
- **Flèches directionnelles** : déplacement.
- **Clic gauche + glisser** : orienter la caméra.
- **Écran tactile** : pavé directionnel.

## État actuel

La branche `feat/aya-eno-foundation` pose les premières fondations jouables : clairière forestière, rivière, sentier, village de départ, caméra de poursuite, commandes clavier/tactiles et HUD de quête. Le héros et les deux habitants disposent maintenant de silhouettes 3D procédurales plus travaillées : vêtements en couches, accessoires de voyage, visages simplifiés et animations légères.

Ces personnages restent des modèles géométriques originaux de prototypage. Ils ne sont pas encore des modèles sculptés ou scannés, et ne disposent pas d'animations squelettiques ni de textures PBR. Les modèles détaillés, sons, collisions, créatures et systèmes de progression seront ajoutés par étapes.
