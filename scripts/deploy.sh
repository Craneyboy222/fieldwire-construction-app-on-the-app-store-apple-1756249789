#!/bin/bash

# Deployment script for the enterprise application

# Exit on error
set -e

# Build the application
./scripts/build.sh

# Upload to AWS S3
aws s3 sync ./build s3://your-bucket-name/build

# Deploy to EC2
ssh -i "your-key.pem" ec2-user@your-ec2-instance "bash -s" <<'ENDSSH'
  cd /var/www/enterprise_app
  git pull origin main
  npm install --production
  pm2 restart all
ENDSSH
