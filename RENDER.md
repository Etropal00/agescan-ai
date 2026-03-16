# Déployer AgeScan AI sur Render

Render héberge le serveur Node.js (app + API) et te donne une URL du type `https://agescan-ai.onrender.com`.

---

## Méthode 1 : En connectant GitHub (recommandé)

### 1. Pousser le projet sur GitHub
- Crée un dépôt (ex. `agescan-ai`) et pousse tout le code (y compris `render.yaml`, `server.js`, `package.json`, `index.html`, `styles.css`, `app.js`).

### 2. Créer un Web Service sur Render
1. Va sur **[render.com](https://render.com)** → **Dashboard** → **New +** → **Web Service**.
2. Connecte ton compte **GitHub** si ce n’est pas déjà fait.
3. Choisis le dépôt **agescan-ai** (ou le nom de ton repo).
4. Render détecte **Node** grâce à `package.json`. Vérifie :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
5. **Environment** : ajoute une variable :
   - **Key** : `OPENAI_API_KEY`
   - **Value** : ta clé API OpenAI
6. Choisis le plan **Free** (ou un autre si tu préfères).
7. Clique sur **Create Web Service**.

### 3. Attendre le déploiement
- Le premier déploiement peut prendre 2–3 minutes.
- Quand le statut est **Live**, ton app est à : **https://TON-SERVICE.onrender.com**

---

## Méthode 2 : Deploy to Render (bouton)

Si le repo est déjà sur GitHub et contient `render.yaml` :

1. Va sur **[render.com](https://render.com)** et connecte GitHub.
2. **New +** → **Blueprint**.
3. Sélectionne le dépôt **agescan-ai**.
4. Render lit `render.yaml`. Il te demandera la valeur de **OPENAI_API_KEY** (tu la saisis une fois).
5. Clique sur **Apply** → le service est créé et déployé.

---

## Variables d’environnement

| Variable          | Obligatoire | Description        |
|-------------------|------------|--------------------|
| `OPENAI_API_KEY` | Oui        | Clé API OpenAI    |
| `PORT`           | Non        | Défini par Render  |

---

## Plan Free Render

- L’app peut se mettre en **veille** après ~15 min sans visite.
- Le premier chargement après veille peut prendre 30–50 secondes (cold start).
- Pour éviter la veille : plan payant ou service qui ping l’URL régulièrement.

---

## Résumé

| Étape              | Action |
|--------------------|--------|
| Code               | Sur GitHub avec `server.js`, `package.json`, `index.html`, `styles.css`, `app.js` |
| Render             | New → Web Service → repo GitHub |
| Build / Start      | `npm install` / `npm start` (déjà dans le projet) |
| Variable           | `OPENAI_API_KEY` = ta clé OpenAI |
| URL                | `https://agescan-ai.onrender.com` (ou le nom que tu as choisi) |
