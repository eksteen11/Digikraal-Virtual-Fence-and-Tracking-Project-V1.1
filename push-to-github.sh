#!/bin/bash

# Script to push Digikraal project to GitHub
# Run this after installing Xcode command-line tools

cd "$(dirname "$0")"

echo "🚀 Pushing to GitHub..."

# Initialize git if needed
if [ ! -d .git ]; then
  echo "📦 Initializing git repository..."
  git init
fi

# Add remote
echo "🔗 Setting up remote..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/eksteen11/Digikraal-Virtual-Fence-and-Tracking-Project-V1.1.git

# Configure git user (if not already set)
if [ -z "$(git config user.name)" ]; then
  git config user.name "eksteen11"
  git config user.email "eksteen11@users.noreply.github.com"
fi

# Stage all files
echo "📝 Staging files..."
git add .

# Commit
echo "💾 Committing changes..."
git commit -m "Initial commit: Phase 1 - Project Setup & Foundation

- Next.js 14 with TypeScript
- Tailwind CSS configured
- shadcn/ui setup
- Project structure created
- All dependencies installed
- Marketing homepage with full UI
- Product pages structure
- Authentication components
- Dashboard components" || echo "⚠️  No changes to commit"

# Set main branch
git branch -M main

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push -u origin main

echo "✅ Done! Check your GitHub repository: https://github.com/eksteen11/Digikraal-Virtual-Fence-and-Tracking-Project-V1.1"


