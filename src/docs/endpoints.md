# API Endpoints

## Authentication

### POST /api/login
- **Description**: Authenticate a user and return a JWT token.
- **Request Body**:
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `200 OK`: Authenticated successfully.
  - `401 Unauthorized`: Invalid credentials.

### POST /api/register
- **Description**: Register a new user.
- **Request Body**:
  - `name` (string): Full name of the user.
  - `email` (string): User's email address.
  - `password` (string): User's password.
- **Responses**:
  - `201 Created`: User registered successfully.
  - `400 Bad Request`: Invalid input data.

## Projects

### GET /api/projects
- **Description**: Retrieve a list of all projects.
- **Responses**:
  - `200 OK`: Returns a list of projects.

### POST /api/projects
- **Description**: Create a new project.
- **Request Body**:
  - `name` (string): Name of the project.
  - `description` (string): Description of the project.
- **Responses**:
  - `201 Created`: Project created successfully.
  - `400 Bad Request`: Invalid input data.