<div align="center">

<img src="./HouseConnect%20modern%20home%20at%20twilight.png" alt="HouseConnect Banner" width="100%" />
A full-stack property discovery platform built with the MERN stack, featuring searchable listings, pagination and account authentication.

[![Live demo](https://img.shields.io/badge/Live%20demo-HouseConnect-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://house-listing-mern.vercel.app/)
[![Source code](https://img.shields.io/badge/Source%20code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/Subh2504/house-listing-mern)

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-181717?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-00684A?style=flat-square&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)

[Overview](#overview) · [Features](#features) · [Architecture](#architecture) · [Local setup](#local-setup) · [API reference](#api-reference) · [Team](#project-team)

</div>

---

## Overview

HouseConnect is an academic full-stack real estate application developed by students of B.Tech CSIT at ITER, SOA University. It provides a foundation for discovering residential properties available to buy or rent and demonstrates the integration of a React client, REST API and MongoDB database.

**Deployment:** [house-listing-mern.vercel.app](https://house-listing-mern.vercel.app/) is the frontend URL published in this repository. The backend hosting address and live end-to-end availability are not independently verified.

## Features

| Capability | Implementation |
| :--- | :--- |
| Property discovery | Browse property cards with responsive grids, loading and empty states. |
| Search and filters | Backend filtering by city, BHK, buy/rent purpose and minimum/maximum price. |
| Pagination | Server-side pagination, with six results per page by default. |
| Account registration and login | Password hashing with bcryptjs; JWT-based login with one-day token expiry. |
| Protected page | The `/add-property` route is wrapped in a protected-route component. |
| Listing creation | Authenticated POST endpoint exists; the frontend form is currently a UI scaffold. |

The current version does not implement property update/delete endpoints, a dedicated property detail route, booking or payment flows.

## Technology stack

| Layer | Technologies |
| :--- | :--- |
| Client | React 19, React Router 7, Vite 7 |
| Styling | Tailwind CSS 3, CSS, PostCSS |
| HTTP | Axios (listing queries), Fetch API (authentication) |
| Server | Node.js, Express 5, CommonJS |
| Data | MongoDB, Mongoose 9 |
| Authentication | JSON Web Tokens, bcryptjs |
| Configuration | dotenv, CORS, Vite environment variables |
| Tooling | npm, ESLint, Git, GitHub |
| Frontend hosting | Vercel |

## Architecture

The client handles navigation and local component state. Express mounts authentication and property routers; controllers perform application logic and use Mongoose models to access MongoDB. JWT middleware checks the authorization header before listing creation.

```mermaid
flowchart LR
    A["Browser<br/>React + Vite"] -->|"HTTP / JSON"| B["Express API"]
    B --> C["Auth routes<br/>register / login"]
    B --> D["Property routes<br/>list / create"]
    C --> E["Auth controller<br/>bcrypt + JWT"]
    D -->|"GET"| F["Property controller"]
    D -->|"POST"| G["JWT middleware"]
    G --> F
    E --> H["Mongoose User model"]
    F --> I["Mongoose Property model"]
    H --> J[("MongoDB")]
    I --> J
```

### Data model

| Model | Fields |
| :--- | :--- |
| User | name, unique email, hashed password, timestamps |
| Property | title, city, price, bhk, purpose (Buy/Rent), image URL, optional createdBy reference, timestamps |

### Repository structure

The source lives in a nested directory within the Git repository.

```text
house-listing-mern/                 # Repository root
├── README.md
└── house-listing-mern/             # Application root
    ├── backend/
    │   ├── config/
    │   ├── controllers/
    │   │   ├── authController.js
    │   │   └── propertyController.js
    │   ├── middleware/
    │   │   └── authMiddleware.js
    │   ├── models/
    │   │   ├── Property.js
    │   │   └── User.js
    │   ├── routes/
    │   │   ├── authRoutes.js
    │   │   └── propertyRoutes.js
    │   ├── package.json
    │   ├── package-lock.json
    │   └── server.js
    └── frontend/
        ├── public/
        ├── src/
        │   ├── api/
        │   │   ├── auth.js
        │   │   └── propertyApi.js
        │   ├── assets/
        │   ├── components/
        │   ├── data/
        │   ├── pages/
        │   │   ├── Home.jsx
        │   │   ├── Listings.jsx
        │   │   ├── Login.jsx
        │   │   ├── Register.jsx
        │   │   └── AddProperty.jsx
        │   ├── App.jsx
        │   ├── main.jsx
        │   └── index.css
        ├── package.json
        ├── package-lock.json
        ├── vite.config.js
        ├── tailwind.config.js
        ├── postcss.config.js
        └── vercel.json
```

Generated dependencies and local environment files are intentionally omitted from this source map.

## Local setup

### Prerequisites

- Git
- Node.js 22.12+ (recommended for the current Vite and Mongoose dependencies)
- npm
- A running MongoDB instance or MongoDB Atlas connection URI

### 1. Clone the repository

```bash
git clone https://github.com/Subh2504/house-listing-mern.git
cd house-listing-mern/house-listing-mern
```

### 2. Configure and start the backend

From the application root:

```bash
cd backend
npm ci
```

Create a local file named `.env` inside `backend/`:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/houseconnect
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
```

Generate a random JWT secret using Node's built-in crypto module and paste the output into the local environment file:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

For Atlas, replace the local MongoDB URI with your own database connection string. Never publish a real database URI or JWT secret.

Start the server:

```bash
npm start
```

Confirm the console reports a MongoDB connection and that the server is listening on port 5000. Keep this terminal open.

### 3. Configure the frontend

In a second terminal, navigate to the cloned repository's application root, then:

```bash
cd frontend
npm ci
```

Replace the contents of the local frontend `.env` with:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

> [!IMPORTANT]
> The current frontend has an API URL mismatch. The authentication helper appends `/register` and `/login` directly to `VITE_API_URL`, whereas the property helper requests that variable itself. Meanwhile, the backend mounts auth at `/api/auth` and properties at `/api/properties`. A single variable cannot satisfy both helpers as currently written.

To run **both** features locally, make these two small adjustments in your local clone (not in the remote repository):

- In `frontend/src/api/auth.js`, replace the API URL declaration with:

  ```js
  const API_URL = `${import.meta.env.VITE_API_URL}/auth`;
  ```

- In `frontend/src/api/propertyApi.js`, replace the API declaration with:

  ```js
  const API = `${import.meta.env.VITE_API_URL}/properties`;
  ```

These changes keep the API base consistent. If you only want to test browsing without changing source files, set `VITE_API_URL=http://localhost:5000/api/properties` instead; authentication will not work with that configuration.

### 4. Run the client

```bash
npm run dev
```

Open the URL printed by Vite, typically [http://localhost:5173](http://localhost:5173/).

If the database is empty, the listings page will show its empty state. Create a test property through the API after registering and logging in, as the frontend listing form is not yet wired to the backend.

### Available commands

| Directory | Command | Purpose |
| :--- | :--- | :--- |
| backend | `npm start` | Start Express |
| frontend | `npm run dev` | Start Vite |
| frontend | `npm run build` | Generate a production build |
| frontend | `npm run preview` | Preview the production build locally |
| frontend | `npm run lint` | Run ESLint |

The backend package's test script is a placeholder; an automated suite is not supplied by that script.

## API reference

Local base URL: `http://localhost:5000/api`

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| POST | `/auth/register` | Public | Create an account with name, email and password. |
| POST | `/auth/login` | Public | Validate credentials and return a JWT and user object. |
| GET | `/properties` | Public | Return a paginated collection of matching properties. |
| POST | `/properties` | Bearer JWT | Create a property record. |

### Listing filters

| Query parameter | Meaning |
| :--- | :--- |
| `city` | Case-insensitive city match |
| `bhk` | Number of bedrooms/hall/kitchen (BHK) |
| `purpose` | `Buy` or `Rent` |
| `minPrice`, `maxPrice` | Inclusive numeric price range |
| `page` | Page number; defaults to 1 |
| `limit` | Page size; defaults to 6 |

Example:

```http
GET /api/properties?city=Kolkata&bhk=2&purpose=Rent&page=1&limit=6
```

Illustrative response shape (empty result):

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "pages": 0,
    "total": 0
  }
}
```

### Test with Postman

1. Send `POST /api/auth/register` with JSON containing `name`, `email`, and `password`.
2. Send `POST /api/auth/login` with the same email and password.
3. Copy the returned token into the Authorization tab (Bearer Token).
4. Send `POST /api/properties` with the following sample JSON:

```json
{
  "title": "Two-bedroom apartment",
  "city": "Kolkata",
  "price": 18000,
  "bhk": 2,
  "purpose": "Rent"
}
```

5. Send `GET /api/properties` to inspect the resulting record and pagination metadata.

Use a development database and test credentials. The current property creation controller assigns `user`, while the model declares `createdBy`; ownership persistence needs to be aligned before relying on it for authorization.

## Deployment

The repository advertises a [Vercel frontend deployment](https://house-listing-mern.vercel.app/), and the frontend includes a `vercel.json` file.

For a new deployment:

1. Host the Express backend on a Node.js-compatible hosting service and configure `MONGO_URI` and `JWT_SECRET` securely.
2. Configure Vercel with the root directory `house-listing-mern/frontend`, the Vite framework, `npm run build` as build command and `dist` as output directory.
3. Apply the shared API-base correction described in local setup and set `VITE_API_URL` to the deployed backend URL ending in `/api`.
4. Rebuild the client and verify registration, login, listing filters and authenticated API creation against the deployed backend.

These are deployment instructions, not a claim that all features are currently working on the published site.

## Development roadmap

- [ ] Align frontend API URL handling for auth and listings.
- [ ] Connect the protected add-property form to the creation API.
- [ ] Align the property ownership field and enforce ownership checks.
- [ ] Add listing details, editing and deletion.
- [ ] Add saved properties and wishlists.
- [ ] Explore booking, payments, notifications and administrative tools.
- [ ] Introduce automated API and UI tests.
- [ ] Remove tracked `node_modules`, ignore local environment files and audit Git history for previously committed secrets.

## Project team

Developed as a collaborative B.Tech CSIT project at **ITER, SOA University**.

The following credits are preserved from the existing project README:

- [Subhradeep Maji](https://github.com/Subh2504)
- Subhamraj
- Shubhang
- Vinay
- virat
- Twinkle

[GitHub contributor history](https://github.com/Subh2504/house-listing-mern/graphs/contributors) reflects recorded repository commits and is distinct from the academic team credits above.

## Contributing

To propose a change, open an issue or create a branch in your fork and submit a pull request describing the change and its validation. Avoid including dependencies, build output, environment files or credentials in commits.

No repository-level license file was visible in the reviewed root directory. The backend npm manifest alone is not sufficient to establish licensing for the entire project; confirm reuse permissions with the project team.

---

<div align="center">

**HouseConnect** · Built with MERN at ITER, SOA University

[Explore the project](https://github.com/Subh2504/house-listing-mern) · [Visit the published demo](https://house-listing-mern.vercel.app/)

</div>
