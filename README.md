![rest-api-justify-text](https://socialify.git.ci/noowz/tictactrip-text-justifier-api/image?description=1&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Auto)

---

## 📙 À propos

Tictactrip Text Justifier API est une API REST en Node.js / TypeScript qui [justifie](https://fr.wikipedia.org/wiki/Justification_(typographie)) un texte passé en paramètre, avec authentification par token et limitation quotidienne de mots.

> 🧠 Ce projet est un exercice technique réalisé pour [**Tictactrip**](https://tictactrip.eu).

---

## 🧭 Table des matières

- [📙 À propos](#-à-propos)
- [🧭 Table des matières](#-table-des-matières)
- [✨ Fonctionnalités](#-fonctionnalités)
- [🧰 Stack technique](#-stack-technique)
- [⚒️ Installation](#️-installation)
- [⚙️ Configuration](#️-configuration)
  - [📁 `.env`](#-env)
- [📡 Endpoints](#-endpoints)
  - [`GET /`](#get-)
  - [`POST /api/token`](#post-apitoken)
  - [`POST /api/justify`](#post-apijustify)
- [🚀 Exemple d’utilisation](#-exemple-dutilisation)
  - [1️⃣ Générer un token](#1️⃣-générer-un-token)
  - [2️⃣ Justifier un texte](#2️⃣-justifier-un-texte)
- [⚠️ Limitations](#️-limitations)
- [📝 Licence](#-licence)

---

## ✨ Fonctionnalités

- ✅ Justification automatique de texte envoyé en POST
- 🔐 Authentification via token unique par email
- 📊 Limite configurable (par défaut **80 000 mots / jour**)
- ⚙️ Gestion d’erreurs avec codes HTTP précis
- 🧠 Stockage des emails, tokens et quotas via **Redis**
- 🧩 Configuration simple via fichier `.env`

---

## 🧰 Stack technique

- ⚡ [Node.js](https://nodejs.org) & [TypeScript](https://typescriptlang.org)
- 🚀 [Fastify](https://fastify.dev) pour créer le serveur
- 🧩  [Zod](https://zod.dev) pour la validation des données
- 🧠 Redis (via [@fastify/redis](https://github.com/fastify/fastify-redis))
- 💥 [@fastify/error](https://github.com/fastify/fastify-error) pour la gestion des erreurs

---

## ⚒️ Installation

1. Cloner le dépôt :

    ```bash
    git clone https://github.com/noowz/tictactrip-text-justifier-api
    cd tictactrip-text-justifier-api
    ```

2. Installer les dépendances :

    ```bash
    npm install
    ```

3. Configurer les variables d’environnement :

    ✅ Un fichier `.env.example` est déjà fourni, copiez-le et renommez-le en `.env` :

    ```bash
    cp .env.example .env
    ```

    🛠️ Puis remplissez vos valeurs (voir section [Configuration](#️-configuration)).

4. Lancer le serveur en développement :

    ```bash
    npm run dev
    ```

---

## ⚙️ Configuration

### 📁 `.env`

```env
NODE_ENV="development"
SERVER_PORT=3333
ORIGIN_URL="http://localhost:3000"
REDIS_URL="<votre_url_redis>"
WORD_LIMIT=80000
JUSTIFY_WIDTH=80
```

🧩 **Description des variables :**

| Variable        | Description                                            |
| --------------- | ------------------------------------------------------ |
| `NODE_ENV`      | Mode d’exécution (`development` ou `production`)       |
| `SERVER_PORT`   | Port d’écoute du serveur                               |
| `ORIGIN_URL`    | URL autorisée pour le CORS                             |
| `REDIS_URL`     | URL de connexion Redis                                 |
| `WORD_LIMIT`    | Limite quotidienne de mots par token                   |
| `JUSTIFY_WIDTH` | Largeur maximale des lignes justifiées (en caractères) |

---

## 📡 Endpoints

### `GET /`

📘 Retourne des informations sur l’API.

**Codes HTTP possibles :**

| Code                        | Signification                 |
| --------------------------- | ----------------------------- |
| `200 OK`                    | Serveur a répondu avec succès |
| `500 Internal Server Error` | Erreur                        |

---

---

### `POST /api/token`

🎟️ Génère un token unique pour un email.

**Body :**

```json
{
  "email": "foo@bar.com"
}
```

**Réponse :**

```json
{
  "token": "uuid-generated-token"
}
```

**Codes HTTP possibles :**

| Code                        | Signification                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `200 OK`                    | Email retrouvé dans Redis avec succès, renvoie le token déjà lié à l'email envoyé dans le body |
| `201 Created`               | Email et token ajoutés à Redis avec succès                                                     |
| `500 Internal Server Error` | Erreur                                                                                         |

---

### `POST /api/justify`

📝 Justifie un texte.

**Headers :**

```text
Authorization: Bearer <token>
Content-Type: text/plain
```

**Body :**

> Le texte à justifier (`text/plain`)

**Réponse :**

> Texte justifié (`text/plain`)

**Codes HTTP possibles :**

| Code                        | Signification                                                          |
| --------------------------- | ---------------------------------------------------------------------- |
| `200 OK`                    | Texte justifié avec succès                                             |
| `401 Unauthorized`          | En-tête d'authentication 'Bearer' manquant ou token invalide ou expiré |
| `402 Payment Required`      | Quota de mots dépassé                                                  |
| `500 Internal Server Error` | Erreur                                                                 |

---

## 🚀 Exemple d’utilisation

### 1️⃣ Générer un token

```bash
curl --location "http://localhost:3333/api/token" --header "Content-Type: application/json" --data-raw "{ \"email\": \"foo@bar.com\" }"
```

### 2️⃣ Justifier un texte

```bash
curl --location "http://localhost:3333/api/justify" --header "Content-Type: text/plain" --header "Authorization: Bearer <token>" --data "Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n’avais pas le temps de me dire: «Je m’endors.» Et, une demi-heure après, la pensée qu’il était temps de chercher le sommeil m’éveillait; je voulais poser le volume que je croyais avoir dans les mains et souffler ma lumière; je n’avais pas cessé en dormant de faire des réflexions sur ce que je venais de lire, mais ces réflexions avaient pris un tour un peu particulier; il me semblait que j’étais moi-même ce dont parlait l’ouvrage: une église, un quatuor, la rivalité de François Ier et de Charles-Quint. Cette croyance survivait pendant quelques secondes à mon réveil; elle ne choquait pas ma raison, mais pesait comme des écailles sur mes yeux et les empêchait de se rendre compte que le bougeoir n’était plus allumé. Puis elle commençait à me devenir inintelligible, comme après la métempsycose les pensées d’une existence antérieure; le sujet du livre se détachait de moi, j’étais libre de m’y appliquer ou non; aussitôt je recouvrais la vue et j’étais bien étonné de trouver autour de moi une obscurité, douce et reposante pour mes yeux, mais peut-être plus encore pour mon esprit, à qui elle apparaissait comme une chose sans cause, incompréhensible, comme une chose vraiment obscure. Je me demandais quelle heure il pouvait être; j’entendais le sifflement des trains qui, plus ou moins éloigné, comme le chant d’un oiseau dans une forêt, relevant les distances, me décrivait l’étendue de la campagne déserte où le voyageur se hâte vers la station prochaine; et le petit chemin qu’il suit va être gravé dans son souvenir par l’excitation qu’il doit à des lieux nouveaux, à des actes inaccoutumés, à la causerie récente et aux adieux sous la lampe étrangère qui le suivent encore dans le silence de la nuit, à la douceur prochaine du retour."
```

---

## ⚠️ Limitations

- 🔄 Le quota de mots est réinitialisé automatiquement tous les **24h**.
- 🧾 La justification est basique (pas de césure ni typographie avancée).
- 🧪 Pas encore de tests unitaires et coverage intégrés (à ajouter pour production).

---

## 📝 Licence

📄 Ce projet est sous licence [MIT](./LICENSE).
