# AgeScan AI

Mini-application web trilingue (FR / EN / ES) : téléversez une photo et recevez un rapport amusant sur l’âge apparent, la vibe et le style, généré par **IA (OpenAI Vision)**.

---

## Déployer sur Render (recommandé)

1. Pousse le projet sur **GitHub** (repo avec `server.js`, `package.json`, `index.html`, `styles.css`, `app.js`).
2. Va sur **[render.com](https://render.com)** → **New +** → **Web Service** → connecte le repo.
3. Build : `npm install` — Start : `npm start` (déjà configuré).
4. Ajoute la variable **OPENAI_API_KEY** (ta clé OpenAI).
5. Déploiement automatique → ton app est à **https://ton-service.onrender.com**.

Guide détaillé : **[RENDER.md](RENDER.md)**.

---

## Activer l’IA (OpenAI)

L’app utilise **OpenAI GPT-4o-mini** pour analyser la photo. Sans clé API, elle affiche des résultats aléatoires (mode démo).

1. Crée une clé sur **[platform.openai.com/api-keys](https://platform.openai.com/api-keys)**.
2. Sur **Render** : Dashboard → ton service → **Environment** → ajoute **OPENAI_API_KEY** = ta clé.

La clé reste côté serveur (jamais exposée dans le navigateur).

---

## Autres déploiements

### RunPod (Docker)
- **[RUNPOD.md](RUNPOD.md)** — image Docker, port 8000, variable OPENAI_API_KEY.

### Netlify
- Déploiement manuel avec le dossier `netlify/` + variable OPENAI_API_KEY (fonctions serverless).

### GitHub Pages (sans IA)

1. Créez un compte sur **[github.com](https://github.com)** si besoin  
2. Créez un nouveau dépôt (ex. `agescan-ai`)  
3. Uploadez les fichiers du projet : `index.html`, `styles.css`, `app.js`  
4. Dans le dépôt : **Settings** → **Pages** → **Source** : choisissez **Deploy from a branch**  
5. Branch : `main`, dossier : **/ (root)** → Save  
6. Votre site sera à : `https://VOTRE-USERNAME.github.io/agescan-ai/`

---

### Vercel

1. Allez sur **[vercel.com](https://vercel.com)** et connectez-vous (ex. avec GitHub)  
2. **Add New** → **Project** → importez votre dépôt GitHub ou uploadez le dossier  
3. Cliquez sur **Deploy**  
4. Vous obtenez une URL du type `https://agescan-ai-xxx.vercel.app`

---

## Fichiers du projet

- `index.html`, `styles.css`, `app.js` — interface
- `server.js` — serveur Node (Express) : statique + `POST /api/analyze` (RunPod / tout hébergement Node)
- `package.json`, `Dockerfile` — déploiement RunPod (ou autre hébergeur Docker)
- `netlify/` + `netlify.toml` — déploiement Netlify (optionnel)

**RunPod** : utilisez `server.js` + Docker (voir RUNPOD.md). **Netlify** : déployez avec le dossier `netlify/` et la variable `OPENAI_API_KEY`.
