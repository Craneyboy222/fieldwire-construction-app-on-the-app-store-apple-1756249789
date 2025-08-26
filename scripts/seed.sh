#!/bin/bash

# Database seeding script

# Exit on error
set -e

# Seed the database with initial data
psql -U postgres -d enterprise_db <<EOF

INSERT INTO Users (name, email, role, password_hash) VALUES ('Admin', 'admin@example.com', 'admin', 'hashed_password');
INSERT INTO Projects (name, description, start_date, end_date, status) VALUES ('Project A', 'Description of Project A', '2023-01-01', '2023-12-31', 'Active');

EOF
