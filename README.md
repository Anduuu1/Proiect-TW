# UniHub

Platformă web pentru organizarea activităților, workshopurilor și evenimentelor dintr-o asociație studențească.

## Data model

| Field | Type | Notes |
| :--- | :--- | :--- |
| title | text | required, max 100 chars |
| status | boolean | toggled from the list, default false (în derulare / finalizată) |
| type | fixed values | workshop, hackathon, social |
| category | relation | Cultură, Educație, Social |
| user | relation | owner of the item |

Sample data used across the initial stages:

1. Atelier de React, active, workshop
2. Hackathon CodeSprint, done, hackathon
3. Seara de board games, active, social

## How to run

The application requires Docker Desktop and Node.js. Open three terminals.

**Terminal 1 – MariaDB:**

```bash
docker compose up -d
```

Check the database container:

```bash
docker compose ps
```

Wait until the container reports the `healthy` status.

**Terminal 2 – Backend:**

```bash
cd backend
npm install
npm run dev
```

**Terminal 3 – Frontend:**

```bash
cd frontend
npm install
npm run dev
```

**Application URLs:**

- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- Health check: http://localhost:3001/health

**Environment variables:**

Create the root `.env` file using `.env.example` as a reference. Also create `backend/.env` using `backend/.env.example`. Do not commit `.env` files to Git.

## AI usage

| Stage | Tool | Usage |
| :---: | :--- | :--- |
| 1 | Gemini | Used for structuring CSS Grid/Flexbox and responsive design rules. |
| 2 | Gemini | Used for writing immutable array functions (map, filter, reduce) and validation logic. |
| 3 | Gemini | Used for setting up the Vite React project, JSX syntax conversion, and cleaning boilerplate code. |
| 4 | Gemini | Used for structuring React components, passing data via props, dynamic list rendering using .map() and key, and conditional rendering. |
| 5 | Gemini | Used for implementing local state (`useState`) and immutable event handlers for toggle and delete actions. |
| 6 | ChatGPT | Used for configuring json-server, creating db.json, separating API requests into api.js, configuring environment variables, implementing useEffect for data fetching, and handling loading and error states. |
| 7 | ChatGPT | Used for implementing controlled form inputs, title validation, POST/PATCH/DELETE API requests, error handling, submission state, data-testid attributes, and testing API persistence. |
| 8 | ChatGPT | Used for implementing React Router navigation, activity detail pages, shared layouts, About and Not Found pages, CSS Modules, preserving data-testid attributes, and testing routes and navigation. |
| 9 | ChatGPT | Used for setting up a custom Node.js and Express backend, implementing the five REST API operations (GET, GET by ID, POST, PATCH, DELETE), server-side validation, CORS configuration, error handling, the `/health` endpoint, frontend integration, removing json-server, testing API requests using REST Client, and updating project documentation. |
| 10 | ChatGPT | Used for configuring MariaDB with Docker Compose, creating the database schema and relationships, implementing the mysql2 connection pool, migrating REST endpoints from in-memory storage to parameterized SQL queries, adding category support, updating React forms and detail pages for full CRUD functionality, and testing data persistence after backend and container restarts. |
| 11 | ChatGPT| Used for implementing user authentication and authorization, securely hashing passwords with bcrypt, creating registration and login endpoints, generating and verifying JWT tokens, protecting backend routes with authentication middleware, enforcing user-specific access to activities, storing JWT tokens on the frontend, attaching authorization headers to API requests, implementing protected frontend routes, and testing authentication and access restrictions. |

---

# Project stages

## Stage 1: static mockup

Static HTML and CSS interface. The project contains a semantic structure with a header, a form section, and a list of cards displaying sample data, fully styled with CSS Grid, Flexbox, variables, and a dark mode theme.

## Stage 2: data logic

Plain JavaScript, no DOM. `activitati.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project

The app now lives in `frontend/`, built with Vite. The data from Stage 2 moved into the main component; the list is initially printed raw.

## Stage 4: components

The list is rendered from the data, through two components:

- `TaskList` receives the whole array and renders one card per item.
- `TaskCard` receives a single item through props and displays it.

### Stage 4 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/Anduuu1/Proiect-TW/tree/main/frontend/src/components) | Open folder |
| S4-R2 | Card receives data through props | [TaskCard.jsx](https://github.com/Anduuu1/Proiect-TW/blob/main/frontend/src/components/TaskCard.jsx) | Read |
| S4-R3 | map + key={id}, no console warnings | [TaskList.jsx](https://github.com/Anduuu1/Proiect-TW/blob/main/frontend/src/components/TaskList.jsx) | F12, Console |
| S4-R4 | Message for empty list | [TaskList.jsx](https://github.com/Anduuu1/Proiect-TW/blob/main/frontend/src/components/TaskList.jsx) | Set array to [] |
| S4-R5 | State changes the card look | [TaskCard.jsx](https://github.com/Anduuu1/Proiect-TW/blob/main/frontend/src/components/TaskCard.jsx) | Toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/Anduuu1/Proiect-TW/blob/main/README.md), [ai-log/etapa-04.md](https://github.com/CONTRIBUTOR/REPOSITORY/blob/main/ai-log/etapa-04.md) | Read |
| S4-R7 | Commit “Stage 4” pushed | [Commit history](https://github.com/Anduuu1/Proiect-TW/commits/main) | Commit history |

### Stage 4 Checklist Status

- [x] S4-R1 Există cel puțin două componente în src/components/, câte una pe fișier.
- [x] S4-R2 Cardul primește datele prin props și nu citește array-ul direct.
- [x] S4-R3 Lista este randată cu map și key={id}, fără avertismente în consolă.
- [x] S4-R4 Lista goală afișează un mesaj.
- [x] S4-R5 Starea elementului modifică aspectul cardului.
- [x] S4-R6 README-ul este actualizat, iar ai-log/etapa-04.md este completat.
- [x] S4-R7 Commit-ul Stage 4 este publicat pe GitHub.

## Stage 5: local state and events

The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are local at this stage; API-based persistence is introduced in later stages.

### Stage 5 Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | List kept in useState, in App | [App.jsx](frontend/src/App.jsx) | Read |
| S5-R2 | Toggling changes state and card look | [App.jsx](frontend/src/App.jsx) / [TaskCard.jsx](frontend/src/components/TaskCard.jsx) | Click a checkbox |
| S5-R3 | Delete removes the item | [App.jsx](frontend/src/App.jsx) / [TaskCard.jsx](frontend/src/components/TaskCard.jsx) | Click Delete |
| S5-R4 | Header counter derived, not in state | [App.jsx](frontend/src/App.jsx) | Toggle, watch header |
| S5-R5 | Immutable updates (no push, splice, assignment) | [App.jsx](frontend/src/App.jsx) | Read |
| S5-R6 | Light/dark toggle: state + data-theme on html | [App.jsx](frontend/src/App.jsx) / [App.css](frontend/src/App.css) | Click the button, both system themes |
| S5-R7 | No console warnings; README + AI log | [README.md](README.md) / [ai-log/etapa-05.md](ai-log/etapa-05.md) | F12, Console |
| S5-R8 | Commit "Stage 5" pushed | Commit history | Check commit history |

## Stage 6: loading data from a mock API

The activities are now loaded from a mock REST API using json-server. The data is stored in `db.json` instead of being hardcoded in `App.jsx`.

The API requests are separated into `src/api.js`, where `fetchActivitati()` retrieves the activities from the `/activitati` endpoint. The API URL is configurable through the `VITE_API_URL` environment variable, with localhost:3001 as the default.

`App.jsx` uses `useEffect` to fetch the activities when the application loads. While the request is pending, a loading message is displayed. If the API request fails, an error message is shown.

The application still supports local toggling and deleting of activities. These changes are not yet saved to the server and are lost on refresh. Persistent updates are implemented in later stages.

### Stage 6 Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S6-R1 | json-server installed and configured | [package.json](frontend/package.json) | Run npm run api |
| S6-R2 | 5+ activities stored in db.json | [db.json](frontend/db.json) | Open localhost:3001/activitati |
| S6-R3 | Activities fetched using useEffect | [App.jsx](frontend/src/App.jsx) | Reload the application |
| S6-R4 | Loading and error states displayed | [App.jsx](frontend/src/App.jsx) / [App.css](frontend/src/App.css) | Stop API and reload |
| S6-R5 | API requests separated into api.js and URL configurable through environment variables | [api.js](frontend/src/api.js) / [.env.example](frontend/.env.example) | Inspect files |
| S6-R6 | README Stage 6 section and AI log updated | [README.md](README.md) / [ai-log/etapa-06.md](ai-log/etapa-06.md) | Read |
| S6-R7 | Commit "Stage 6" pushed | [Commit history](https://github.com/Anduuu1/Proiect-TW/commits/main) | Commit history |

### Stage 6 Checklist Status

- [x] S6-R1 json-server is installed and configured.
- [x] S6-R2 At least 5 activities are stored in db.json.
- [x] S6-R3 Activities are fetched using useEffect.
- [x] S6-R4 Loading and error messages are displayed.
- [x] S6-R5 API requests are separated into api.js and the URL is configurable.
- [x] S6-R6 README and AI log are updated.
- [x] S6-R7 Commit "Stage 6" is published on GitHub.

## Stage 7: form and validation

The application now supports creating, updating, and deleting activities through the mock REST API.

A controlled form allows users to add activities by entering a title and selecting a priority (small, medium, or high). The title is required and limited to 100 characters. Validation errors are displayed directly in the form.

All API requests are handled in `src/api.js` through a shared `request()` function. The application uses POST to create activities, PATCH to update their completion status, and DELETE to remove them.

The interface updates only after the server confirms the operation. If a request fails, an error message is displayed and the form preserves the entered text. The submit button is disabled while a request is pending to prevent duplicate submissions.

`data-testid` attributes were added to the form, activity cards, loading state, error state, and empty-list message to support automated testing.

### Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | Controlled form with title and priority | [TaskForm.jsx](frontend/src/components/TaskForm.jsx) | Inspect form |
| S7-R2 | Required title and maximum 100 characters | [TaskForm.jsx](frontend/src/components/TaskForm.jsx) | Submit empty title / enter long title |
| S7-R3 | Shared API request function and POST/PATCH/DELETE | [api.js](frontend/src/api.js) | Inspect API functions |
| S7-R4 | New activities are saved through POST | [App.jsx](frontend/src/App.jsx) / [api.js](frontend/src/api.js) | Add an activity and refresh |
| S7-R5 | Toggle and delete operations persist on the server | [App.jsx](frontend/src/App.jsx) / [api.js](frontend/src/api.js) | Toggle/delete and refresh |
| S7-R6 | Errors preserve form input and pending requests disable submit | [TaskForm.jsx](frontend/src/components/TaskForm.jsx) | Stop API / test delayed API |
| S7-R7 | Required data-testid attributes are present | [TaskForm.jsx](frontend/src/components/TaskForm.jsx), [TaskCard.jsx](frontend/src/components/TaskCard.jsx), [TaskList.jsx](frontend/src/components/TaskList.jsx), [App.jsx](frontend/src/App.jsx) | Inspect elements in browser Console |
| S7-R8 | README Stage 7 section and AI log updated | [README.md](README.md) / [ai-log/etapa-07.md](ai-log/etapa-07.md) | Read |
| S7-R9 | Commit "Stage 7" pushed | [Commit history](https://github.com/Anduuu1/Proiect-TW/commits/main) | Commit history |

### Stage 7 Checklist Status

- [x] S7-R1 Controlled form with title and priority.
- [x] S7-R2 Required title and maximum 100 characters.
- [x] S7-R3 Shared API request function and POST/PATCH/DELETE.
- [x] S7-R4 New activities are saved through POST.
- [x] S7-R5 Toggle and delete operations persist on the server.
- [x] S7-R6 Errors preserve form input and pending requests disable submit.
- [x] S7-R7 Required data-testid attributes are present.
- [x] S7-R8 README and AI log are updated.
- [x] S7-R9 Commit "Stage 7" pushed.

## Stage 8: Routing and Component Styling

### Implementation

- Installed and configured React Router for navigation between pages without reloading the document.
- Created the home page for displaying activities.
- Implemented a detail page for each activity, using the ID from the URL.
- Added the About page and the 404 page for unknown routes.
- Created the Layout component for shared elements: header, navigation and footer.
- Preserved the dark/light theme and the volunteer progress indicator.
- Separated component styles using CSS Modules.
- Kept global styles in `index.css`.
- Preserved the `data-testid` attributes required for testing.

### Routes

| Route | Page |
|---|---|
| `/` | Activities list |
| `/activitati/:id` | Activity details |
| `/despre` | About UniHub |
| `*` | 404 page |

### CSS Modules

- `TaskCard.module.css`
- `TaskForm.module.css`
- `TaskList.module.css`
- `Layout.module.css`

### Testing

- [x] Navigation between pages works without a page refresh.
- [x] Clicking an activity title opens its detail page.
- [x] Refreshing the detail page works correctly.
- [x] An invalid activity ID displays an error.
- [x] Unknown routes display the 404 page.
- [x] Browser Back navigation works.
- [x] CSS Modules are used for component styling.
- [x] The required `data-testid` attributes are preserved.

## Stage 9: Own Backend with Express

### Implementation

- Created a separate backend using Node.js and Express.
- Implemented the REST API for activities.
- Added the five required operations: GET all, GET by ID, POST, PATCH and DELETE.
- Implemented server-side validation for activity data.
- Added appropriate HTTP status codes and error handling.
- Configured CORS to allow requests from the frontend.
- Added the `/health` endpoint to check server availability.
- Separated the Express application (`app.js`) from the server startup file (`server.js`).

### Data Storage

During Stage 9, activity data was stored in memory on the backend and was reset when the server restarted. In Stage 10, this storage was replaced with MariaDB, allowing data to persist across backend and container restarts.

### How to Run

**Backend:**

```bash
cd backend
npm install
npm run dev
```

The backend runs at `http://localhost:3001`.

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

Health check: `http://localhost:3001/health`

### Testing

- [x] All five REST operations were tested using the REST Client extension.
- [x] Creating an activity returns HTTP 201.
- [x] Updating an activity works correctly.
- [x] Deleting an activity returns HTTP 204.
- [x] Requesting a nonexistent activity returns HTTP 404.
- [x] Submitting an empty title returns HTTP 400 with an error message.
- [x] The frontend communicates with the Express backend.
- [x] CORS allows requests from the frontend.
- [x] Removed `json-server`, its npm script and `frontend/db.json`.

## Stage 10: Persistence and Full CRUD with MariaDB

### Implementation

- Integrated MariaDB as the persistent database for UniHub.
- Configured MariaDB 11.4 using Docker Compose.
- Created a persistent Docker volume (`db_data`) to preserve database contents.
- Created the database schema with three tables: `users`, `categorii` and `activitati`.
- Added primary keys, foreign keys, indexes and appropriate data types.
- Implemented the relationships between users, categories and activities.
- Added initial demo data and three activity categories.
- Configured database credentials using environment variables and `.env` files.
- Added a MariaDB connection pool using `mysql2/promise`.
- Updated the Express backend to use MariaDB instead of in-memory storage.
- Implemented parameterized SQL queries to prevent SQL injection.
- Used LEFT JOIN to retrieve activity information together with category names.
- Added the `GET /categorii` endpoint.
- Extended server-side validation to support `categorie_id`.
- Updated the frontend to load activities and categories from the database.
- Extended the activity form to support category selection and status editing.
- Implemented complete CRUD functionality in the activity detail page.

### Database Structure

| Table | Description |
|---|---|
| `users` | Stores demo user information |
| `categorii` | Stores activity categories |
| `activitati` | Stores activities, priorities, completion status and relationships |

The `activitati` table references `users` through `user_id` and `categorii` through `categorie_id`.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/activitati` | Retrieve all activities |
| GET | `/activitati/:id` | Retrieve one activity |
| POST | `/activitati` | Create an activity |
| PATCH | `/activitati/:id` | Update an activity |
| DELETE | `/activitati/:id` | Delete an activity |
| GET | `/categorii` | Retrieve all categories |
| GET | `/health` | Check server availability |

### Testing

- [x] MariaDB starts successfully using Docker Compose.
- [x] The backend connects successfully to MariaDB.
- [x] Activities and categories are loaded from the database.
- [x] Activity creation works through POST.
- [x] Activity editing works through PATCH.
- [x] Activity deletion works through DELETE.
- [x] Activity status can be changed.
- [x] Categories are displayed correctly using LEFT JOIN.
- [x] Data persists after restarting the backend.
- [x] Data persists after restarting the Docker container.
- [x] The frontend communicates correctly with the database-backed API.
- [x] README and AI log updated.
- [x] Stage 10 commit pushed to GitHub.


## Stage 11: Authentication with JWT

Implemented user authentication using JWT and bcrypt.

Features:
- User registration with name, email and password.
- Passwords are stored as bcrypt hashes.
- User login using email and password.
- JWT tokens are used to authenticate requests.
- Protected API routes require a valid token.
- Each activity belongs to a specific user.
- Users can only access and manage their own activities.
- User identity is extracted from the JWT token.
- Sessions persist after refreshing the page.
- Logout removes the authentication token.

Demo accounts:
- ana@unihub.local / parola123
- bogdan@unihub.local / parola123

## Project Status

- [x] Stage 10: MariaDB and CRUD
- [x] Stage 11: Authentication with JWT
- [ ] Stage 12: Docker Compose


## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: Authentication with JWT
- [ ] Stage 12: Docker Compose