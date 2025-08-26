/* Initial migration */
CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE Projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Tasks (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_to INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    due_date DATE,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Documents (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    uploaded_by INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE RFIs (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    asked_by INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    status VARCHAR(50) NOT NULL,
    answer TEXT,
    answered_by INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    answer_date TIMESTAMP
);

CREATE TABLE Photos (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    photo_path TEXT NOT NULL,
    uploaded_by INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Videos (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    video_path TEXT NOT NULL,
    uploaded_by INTEGER REFERENCES Users(id) ON DELETE SET NULL,
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Permissions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id) ON DELETE CASCADE,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    role VARCHAR(50) NOT NULL
);

CREATE TABLE Integrations (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE CASCADE,
    tool_name VARCHAR(255) NOT NULL,
    api_key VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL
);