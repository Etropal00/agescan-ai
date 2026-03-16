# Déployer AgeScan AI sur RunPod – pas à pas

Choisis **une** des deux méthodes.

---

## Méthode A : Avec Docker (sur ton PC)

### 1. Démarrer Docker
- Ouvre **Docker Desktop** et attends qu’il soit bien démarré (icône verte).

### 2. Builder l’image
Dans PowerShell, dans le dossier du projet :

```powershell
cd "c:\ai\APP QUEL AGE AS TU"
.\deploy.ps1
```

Ou à la main :

```powershell
docker build -t agescan-ai .
```

### 3. Pousser sur Docker Hub
- Crée un compte sur [hub.docker.com](https://hub.docker.com) si besoin.
- Crée un **Access Token** : Docker Hub → Account Settings → Security → New Access Token.

Puis dans PowerShell (remplace **TON_COMPTE** par ton identifiant Docker Hub) :

```powershell
docker tag agescan-ai:latest TON_COMPTE/agescan-ai:latest
docker login
docker push TON_COMPTE/agescan-ai:latest
```

### 4. Créer le Pod sur RunPod
1. Va sur [runpod.io](https://www.runpod.io) → **Console** → **Pods** → **+ Deploy**.
2. **Container Image** : `TON_COMPTE/agescan-ai:latest`
3. **Expose HTTP Ports** : `8000`
4. **Environment Variables** : ajoute `OPENAI_API_KEY` = ta clé OpenAI.
5. Lance le Pod.
6. Ouvre l’URL affichée : `https://XXXXX-8000.proxy.runpod.net`

---

## Méthode B : Sans Docker – GitHub + RunPod

Si tu préfères ne pas utiliser Docker sur ton PC.

### 1. Mettre le projet sur GitHub
- Crée un dépôt sur [github.com](https://github.com) (ex. `agescan-ai`).
- Uploade tout le dossier du projet (ou utilise Git pour push).

### 2. Configurer le build automatique
- Dans le dépôt GitHub : **Settings** → **Secrets and variables** → **Actions**.
- **New repository secret** :
  - `DOCKERHUB_USERNAME` = ton identifiant Docker Hub
  - `DOCKERHUB_TOKEN` = ton token Docker Hub (créé sur hub.docker.com)

À chaque **push sur `main`**, GitHub Actions build l’image et la pousse sur Docker Hub (`TON_COMPTE/agescan-ai:latest`).

### 3. Sur RunPod
- Comme en Méthode A, étape 4 : crée un Pod avec l’image `TON_COMPTE/agescan-ai:latest`, port **8000**, variable **OPENAI_API_KEY**.

---

## Résumé

| Étape              | Où / Quoi |
|--------------------|-----------|
| Build image        | `docker build -t agescan-ai .` ou script `deploy.ps1` |
| Push image         | `docker push TON_COMPTE/agescan-ai:latest` ou via GitHub Actions |
| RunPod – Image     | `TON_COMPTE/agescan-ai:latest` |
| RunPod – Port      | **8000** |
| RunPod – Variable  | **OPENAI_API_KEY** = clé OpenAI |
| URL finale         | **https://TON_POD_ID-8000.proxy.runpod.net** |
