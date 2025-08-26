#!/bin/bash

# Build script for the enterprise application

# Exit on error
set -e

# Clean previous builds
rm -rf ./build

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Build backend
cd backend
npm install
npm run build
cd ..

# Build mobile
cd mobile
npm install
npm run build
cd ..
