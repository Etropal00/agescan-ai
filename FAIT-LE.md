# Déploiement Render – 3 étapes

Le dépôt Git est prêt (commit « AgeScan AI - ready for Render »). Il reste à pousser sur GitHub puis à connecter Render.

---

## Étape 1 : Créer le repo sur GitHub

1. Va sur **https://github.com/new**
2. **Repository name** : `agescan-ai` (ou un autre nom)
3. Laisse **Public**, ne coche pas « Add a README »
4. Clique **Create repository**
5. Garde la page ouverte : tu verras des commandes « …or push an existing repository from the command line »

---

## Étape 2 : Pousser le code

Ouvre **PowerShell** dans le dossier du projet puis exécute (remplace **TON_COMPTE** par ton identifiant GitHub) :

```powershell
cd "c:\ai\APP QUEL AGE AS TU"
git branch -M main
git remote add origin https://github.com/TON_COMPTE/agescan-ai.git
git push -u origin main
```

Si on te demande de te connecter, utilise ton compte GitHub (ou un token).

---

## Étape 3 : Déployer sur Render

1. Va sur **https://render.com** et connecte-toi (ou crée un compte).
2. **Dashboard** → **New +** → **Web Service**.
3. Connecte **GitHub** si ce n’est pas déjà fait, puis choisis le repo **agescan-ai**.
4. Render pré-remplit :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
5. Dans **Environment** → **Add Environment Variable** :
   - **Key** : `OPENAI_API_KEY`
   - **Value** : ta clé OpenAI
6. Clique **Create Web Service**.
7. Attends 2–3 minutes : quand le statut est **Live**, ton app est en ligne.

L’URL sera du type : **https://agescan-ai.onrender.com** (ou le nom que tu as choisi).

---

C’est tout.
