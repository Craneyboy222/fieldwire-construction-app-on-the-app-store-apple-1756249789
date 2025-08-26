#!/bin/bash

# Database migration script

# Exit on error
set -e

# Connect to PostgreSQL and run migrations
psql -U postgres -c "CREATE DATABASE enterprise_db;"

# Run migration files
# Assuming migration files are in the migrations directory
for file in ./migrations/*.sql; do
  psql -U postgres -d enterprise_db -f "$file"
done
