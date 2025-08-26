/* Indexes migration */
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_status ON Projects(status);
CREATE INDEX idx_tasks_project_id ON Tasks(project_id);
CREATE INDEX idx_documents_project_id ON Documents(project_id);
CREATE INDEX idx_rfis_project_id ON RFIs(project_id);
CREATE INDEX idx_photos_project_id ON Photos(project_id);
CREATE INDEX idx_videos_project_id ON Videos(project_id);
CREATE INDEX idx_permissions_user_id_project_id ON Permissions(user_id, project_id);
CREATE INDEX idx_integrations_project_id ON Integrations(project_id);