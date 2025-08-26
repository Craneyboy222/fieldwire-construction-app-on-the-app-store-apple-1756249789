#!/bin/bash

# Setup script for the enterprise application

# Exit on error
set -e

# Update package lists
sudo apt-get update

# Install necessary packages
sudo apt-get install -y nodejs npm postgresql postgresql-contrib

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install Node.js dependencies
npm install

# Create environment file
cat <<EOL > .env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgres://username:password@localhost:5432/enterprise_db
JWT_SECRET=your_jwt_secret
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
EOL

# Initialize the database
./scripts/migrate.sh
./scripts/seed.sh

# Build the application
./scripts/build.sh
