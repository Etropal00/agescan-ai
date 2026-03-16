# Déployer AgeScan AI sur RunPod

L’app tourne en **un seul conteneur** : serveur Node.js qui sert l’interface et l’API d’analyse (OpenAI Vision).

## Prérequis

- Compte [RunPod](https://www.runpod.io/)
- Clé API OpenAI (`OPENAI_API_KEY`)
- Docker (en local pour builder l’image)

## 1. Builder l’image Docker

À la racine du projet (où se trouvent `Dockerfile`, `server.js`, `index.html`, etc.) :

```bash
docker build -t agescan-ai:latest .
```

## 2. Tester en local

```bash
docker run --rm -p 8000:8000 -e OPENAI_API_KEY=sk-... agescan-ai:latest
```

Ouvre http://localhost:8000 : l’app et l’analyse doivent fonctionner.

## 3. Pousser l’image (Docker Hub)

```bash
docker tag agescan-ai:latest VOTRE_USER_DOCKERHUB/agescan-ai:latest
docker push VOTRE_USER_DOCKERHUB/agescan-ai:latest
```

Ou utilisez le **Registry RunPod** (voir la doc RunPod).

## 4. Créer un Pod sur RunPod

1. **RunPod Console** → **Pods** → **Deploy** (ou **+ New Pod**).
2. Choisir un **GPU** ou **CPU-only** (l’API OpenAI fait le travail, pas besoin de GPU pour ce service).
3. **Container Image** : `VOTRE_USER_DOCKERHUB/agescan-ai:latest` (ou l’image du Registry RunPod).
4. **Expose HTTP Ports** : `8000` (obligatoire pour que RunPod expose l’app).
5. **Environment Variables** :
   - `OPENAI_API_KEY` = votre clé OpenAI
   - `PORT` = `8000` (optionnel, c’est le défaut dans le serveur)
6. Lancer le Pod.

## 5. Accéder à l’app

Quand le Pod est en **Running** :

- RunPod affiche une URL du type :  
  **https://VOTRE_POD_ID-8000.proxy.runpod.net**
- Ouvrez cette URL dans le navigateur : c’est votre AgeScan AI en ligne.

## Résumé des fichiers pour RunPod

| Fichier        | Rôle |
|----------------|------|
| `server.js`    | Serveur Express : fichiers statiques + `POST /api/analyze` (OpenAI) |
| `Dockerfile`   | Image Node, port 8000, `node server.js` |
| `package.json` | Dépendance `express` |
| `index.html`, `styles.css`, `app.js` | Interface (servis en statique) |

L’app appelle toujours `window.location.origin + '/api/analyze'`, donc sur RunPod elle utilisera automatiquement l’URL du Pod (HTTPS via le proxy RunPod).

## Limites RunPod

- **Timeout** : ~100 secondes par requête (proxy). Une analyse OpenAI Vision reste en général sous 10–30 s.
- **HTTPS** : Le proxy fournit HTTPS ; le serveur écoute en HTTP en interne (port 8000).
- Pas de persistance : arrêt du Pod = données perdues (ici pas de BDD, uniquement analyse à la volée).

## Sans Docker (Node direct sur un Pod)

Si vous lancez un Pod avec une image de base (ex. Ubuntu) et que vous installez Node à la main :

```bash
cd /workspace
# copier les fichiers du projet ici
npm install
PORT=8000 OPENAI_API_KEY=sk-... node server.js
```

Pensez à exposer le port **8000** dans la config du Pod (Expose HTTP Ports).
