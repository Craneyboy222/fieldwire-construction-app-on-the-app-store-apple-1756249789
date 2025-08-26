/* Constraints migration */
ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'manager', 'contributor'));
ALTER TABLE Projects ADD CONSTRAINT chk_status CHECK (status IN ('planned', 'in-progress', 'completed', 'on-hold'));
ALTER TABLE Tasks ADD CONSTRAINT chk_status CHECK (status IN ('not-started', 'in-progress', 'completed', 'blocked'));
ALTER TABLE RFIs ADD CONSTRAINT chk_status CHECK (status IN ('open', 'closed', 'pending'));
ALTER TABLE Integrations ADD CONSTRAINT chk_status CHECK (status IN ('active', 'inactive', 'pending'));