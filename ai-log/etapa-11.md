# Stage 11: AI log

## Tools

| Tool | Purpose |
|---|---|
| ChatGPT | Assistance with authentication architecture, JWT implementation, backend and frontend integration, debugging and documentation. |
| Visual Studio Code | Writing and editing the project files. |
| Node.js and npm | Installing dependencies and running the Express backend and React frontend. |
| MariaDB | Storing user accounts, password hashes, categories and activities. |
| bcryptjs | Hashing passwords and verifying login credentials. |
| jsonwebtoken | Generating and verifying JWT authentication tokens. |
| REST Client | Testing authentication endpoints, protected routes and user permissions. |
| Browser | Testing login, registration, protected pages, session persistence and logout. |

## Conversations

- ChatGPT – (https://chatgpt.com/c/6b16a072-7e24-83eb-be51-74b6baddee21)

## Key requests

### 1. Configure JWT authentication

- **Asked:** How to configure JWT authentication securely in the existing Express backend.
- **Got:** Instructions for installing `jsonwebtoken`, configuring `JWT_SECRET` and `JWT_EXPIRES_IN`, and generating authentication tokens.
- **Changed or rejected:** Adapted the configuration to the existing backend structure and kept the real JWT secret in `backend/.env`, using only a placeholder in `.env.example`.

### 2. Implement password hashing

- **Asked:** How to securely store user passwords instead of saving them as plain text.
- **Got:** A password hashing implementation using `bcryptjs`, with password verification through `bcrypt.compare()`.
- **Changed or rejected:** Used the existing `users` table and the `parola_hash` column, keeping the Romanian field names.

### 3. Implement authentication endpoints

- **Asked:** How to implement user registration, login and current-user verification.
- **Got:** Three endpoints: `POST /auth/register`, `POST /auth/login` and `GET /auth/me`.
- **Changed or rejected:** Adapted the request fields to use `nume`, `email` and `parola`, preserving the required API endpoint names.

### 4. Create authentication middleware

- **Asked:** How to protect backend routes using JWT tokens.
- **Got:** A `requireAuth` middleware that checks the Authorization header, verifies the JWT and extracts the authenticated user's ID.
- **Changed or rejected:** Used `req.user.id` as the source of the authenticated user's identity.

### 5. Restrict activities by user

- **Asked:** How to ensure that users can only access and manage their own activities.
- **Got:** Updated SQL queries for GET, GET by ID, POST, PATCH and DELETE operations, filtering activities by the authenticated user's ID.
- **Changed or rejected:** Preserved the `/activitati` endpoint and the existing UniHub data model instead of using the example `/tasks` structure.

### 6. Integrate authentication into the React frontend

- **Asked:** How to store the JWT token, attach it to API requests and manage the authenticated user.
- **Got:** Updated `api.js` functions and an `AuthContext` that handles login, registration, session verification and logout.
- **Changed or rejected:** Used `localStorage` to persist the token and automatically included the Authorization header in protected API requests.

### 7. Implement protected routes and authentication pages

- **Asked:** How to restrict frontend pages to authenticated users and provide login and registration forms.
- **Got:** A `ProtectedRoute` component, `LoginPage`, `RegisterPage` and shared authentication form styles.
- **Changed or rejected:** Preserved the existing UniHub routes, including `/activitati/:id` and `/despre`, and adapted the forms to the existing Romanian interface.

### 8. Update the application layout

- **Asked:** How to display the authenticated user's name and provide a logout button.
- **Got:** An updated `Layout.jsx` with conditional navigation, the current user's name and a logout action.
- **Changed or rejected:** Kept the existing layout and navigation structure while adapting the header to UniHub.

### 9. Test authentication and user permissions

- **Asked:** How to verify that authentication works and that users cannot access activities belonging to other accounts.
- **Got:** A testing procedure using REST Client and the browser, covering login, protected routes, activity ownership, session persistence and logout.
- **Changed or rejected:** Used the demo accounts `ana@unihub.local` and `bogdan@unihub.local` to verify that each user sees only their own activities. Verified that unauthorized GET, PATCH and DELETE requests return HTTP 404, while requests without a token return HTTP 401.

### 10. Update project documentation

- **Asked:** How to document Stage 11 implementation,