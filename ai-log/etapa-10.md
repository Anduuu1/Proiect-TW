# Stage 10: AI log

## Tools

| Tool | Purpose |
|---|---|
| ChatGPT | Assistance with database architecture, Docker configuration, backend implementation, frontend integration, debugging and documentation. |
| Visual Studio Code | Writing and editing the project files. |
| Docker Desktop | Running the MariaDB database container. |
| Node.js and npm | Installing dependencies and running the Express backend and React frontend. |
| MariaDB | Persistent relational database for storing activities, categories and users. |
| REST Client | Testing REST API requests and verifying backend responses. |
| Browser | Testing the frontend and checking CRUD functionality. |

## Conversations

- ChatGPT – (https://chatgpt.com/c/6b168fec-e454-83ed-ac29-19db0fa897ad)
## Key requests

### 1. Configure MariaDB using Docker Compose

- **Asked:** How to configure a MariaDB 11.4 container, persistent storage and automatic database initialization.
- **Got:** A Docker Compose configuration with environment variables, a named volume, schema initialization and a health check.
- **Changed or rejected:** Adapted the database configuration to the existing UniHub project structure.

### 2. Create the database schema

- **Asked:** How to create the required database tables and relationships for the application.
- **Got:** A SQL schema containing `users`, `categorii` and `activitati`, with primary keys, foreign keys, indexes and appropriate data types.
- **Changed or rejected:** Adapted the example structure to use the existing Romanian field and table names, including `titlu`, `gata`, `prioritate` and `categorie_id`.

### 3. Configure the MariaDB connection

- **Asked:** How to connect the Express backend to MariaDB securely.
- **Got:** A connection pool using `mysql2/promise`, environment variables and `dotenv`.
- **Changed or rejected:** Kept database credentials in separate `.env` files for the root project and backend, while adding them to `.gitignore`.

### 4. Migrate the REST API to MariaDB

- **Asked:** How to replace in-memory data storage with database queries while preserving the existing REST API.
- **Got:** Updated GET, GET by ID, POST, PATCH and DELETE operations using parameterized SQL queries.
- **Changed or rejected:** Preserved the existing `/activitati` endpoint and the Romanian data model instead of using the example `/tasks` structure.

### 5. Implement categories and database relationships

- **Asked:** How to retrieve activities together with their category names and provide categories to the frontend.
- **Got:** A `LEFT JOIN` query and a new `GET /categorii` endpoint.
- **Changed or rejected:** Used `categorie_id` as the relationship field and added validation for category references.

### 6. Update the React frontend

- **Asked:** How to integrate database-backed activities and categories into the existing frontend.
- **Got:** Updated API functions, activity forms, category selection and activity detail pages.
- **Changed or rejected:** Preserved the existing application layout, styling, navigation and `data-testid` attributes while adding editing and deletion functionality.

### 7. Implement full CRUD functionality

- **Asked:** How to support creating, editing and deleting activities, including changing their completion status.
- **Got:** A reusable form for adding and editing activities, together with edit and delete actions on the detail page.
- **Changed or rejected:** Customized the edit and delete buttons to match the existing visual design.

### 8. Test persistence and database functionality

- **Asked:** How to verify that database integration works correctly and that data survives restarts.
- **Got:** A testing procedure covering activity creation, editing, deletion, category display and persistence after backend and Docker container restarts.
- **Changed or rejected:** Verified persistence using the existing Docker volume without deleting it.

### 9. Update project documentation

- **Asked:** How to document Stage 10 implementation, database structure, API endpoints, testing and AI usage.
- **Got:** Updated README content and this AI log, describing the migration to MariaDB and the completed functionality.
- **Changed or rejected:** Adapted the documentation to UniHub's actual implementation and naming conventions.

## What I learned / what did not work

- How to configure and run MariaDB using Docker Compose.
- How Docker volumes preserve database data even after restarting containers.
- How to design relational database tables using primary keys and foreign keys.
- How to connect Node.js and Express to MariaDB using `mysql2/promise`.
- Why parameterized SQL queries are important for preventing SQL injection.
- How to use `LEFT JOIN` to retrieve related information from multiple tables.
- How to implement complete CRUD operations using a relational database.
- How to separate database configuration from application code using environment variables.
- How to integrate database-backed API endpoints into an existing React application.
- How to test data persistence after restarting the backend and database container.

One important issue was adapting the example implementation to the existing UniHub project. The original examples used different table names and field names, so they had to be adjusted to preserve compatibility with the existing frontend and REST API.

The migration was completed successfully, and activity data now persists in MariaDB instead of being stored only in backend memory.