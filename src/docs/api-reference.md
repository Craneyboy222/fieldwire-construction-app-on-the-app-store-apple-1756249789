# API Reference

## Authentication Endpoints

### POST /api/login
- **Purpose**: Authenticate a user and generate a JWT token.
- **Headers**: None
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "userpassword"
  }
  ```
- **Responses**:
  - `200 OK`: Authenticated successfully, returns JWT token.
  - `401 Unauthorized`: Invalid credentials.

### POST /api/register
- **Purpose**: Register a new user account.
- **Headers**: None
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "johndoe@example.com",
    "password": "securepassword"
  }
  ```
- **Responses**:
  - `201 Created`: User registered successfully.
  - `400 Bad Request`: Invalid input data.

## Project Endpoints

### GET /api/projects
- **Purpose**: Retrieve all projects.
- **Headers**: `Authorization: Bearer {token}`
- **Responses**:
  - `200 OK`: List of projects.

### POST /api/projects
- **Purpose**: Create a new project.
- **Headers**: `Authorization: Bearer {token}`
- **Body**:
  ```json
  {
    "name": "New Project",
    "description": "Project description"
  }
  ```
- **Responses**:
  - `201 Created`: Project created successfully.
  - `400 Bad Request`: Invalid input data.