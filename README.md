# 🎮 Mode Triche : CTF de game hacking

> *Astra Legends* lance son tournoi mondial doté de 50 000 €. Un joueur anonyme, **Gl1tch**, affiche déjà 999 999 points.
> Pixelforge Studio t'engage pour casser chaque protection du jeu comme le ferait un tricheur… puis pour démasquer Gl1tch.

**Mode Triche** est un CTF jouable entièrement dans le navigateur, sur le thème du **piratage de jeu vidéo** :
modification de sauvegarde, édition de mémoire, speedhack, wallhack, falsification de paquets, prédiction d'aléatoire,
keygen, contournement d'anti-triche, forge de signatures et enquête finale.

## 🕹️ Jouer

- **En ligne** : activer GitHub Pages sur la branche `main` (dossier racine), puis ouvrir `https://vbenji23.github.io/mode-triche-ctf/`
- **En local** : ouvrir `index.html` dans un navigateur (aucune installation, aucun serveur nécessaire)

## 🗺️ Les zones

| # | Zone | Thème |
|---|------|-------|
| 01 | Écran titre | Easter egg |
| 02 | Fichier de sauvegarde | Encodage, checksum |
| 03 | Scanner de mémoire | Memory editing |
| 04 | Contre-la-montre | Speedhack |
| 05 | Brouillard de guerre | Wallhack (DOM + canvas) |
| 06 | Boutique & réseau | Rejeu et falsification de paquets |
| 07 | Coffres à butin | Générateur pseudo-aléatoire prévisible |
| 08 | Clé de licence | Reverse JS, keygen |
| 09 | Contenu payant | Contrôle côté client |
| 10 | Anti-triche | Désobfuscation, contrôle d'intégrité |
| 11 | Classement | HMAC à clé faible |
| 12 | Démasquer Gl1tch | OSINT, métadonnées, logique |

À cela s'ajoutent **3 drapeaux bonus** cachés ailleurs dans le client.

- Format des drapeaux : `TRICHE{...}`
- 100 gemmes au départ, 10 gemmes par indice, +15 gemmes par drapeau bonus
- Chrono, rang final (de *Script Kiddie* à *Speedrunner Légendaire*), progression sauvegardée dans le navigateur

## 🧰 Compétences travaillées

Outils de développement du navigateur (console, inspecteur, sources) · base64 / JSON · reverse engineering JavaScript ·
désobfuscation · cryptographie faible (checksum, LCG, HMAC) · confiance aveugle dans le client · OSINT et métadonnées.

## ⚖️ Fair-play

Tout est côté client, donc tout est lisible. Le but n'est pas d'extraire les drapeaux des tables de données,
mais de **casser chaque mécanique** comme un vrai tricheur.

## 📁 Structure

```
index.html        page principale
css/style.css     thème néon rétro
js/sha256.js      SHA-256 / HMAC en JS pur
js/data.js        ressources du jeu
js/core.js        moteur du CTF (état, interface, drapeaux)
js/guardian.js    anti-triche GuardianAC
js/levels.js      les 12 zones
```

## ⚠️ Avertissement

Projet **éducatif**. Astra Legends, Pixelforge, Gl1tch et tous les personnages sont **fictifs**.
Tricher dans un vrai jeu en ligne viole ses conditions d'utilisation et peut être illégal :
ne mets ces techniques en pratique que sur des systèmes que tu as le droit de tester.

---
Réalisé par **vbenji23** · étudiant en cybersécurité à Guardia Cyber School
